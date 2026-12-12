use serde::{Deserialize, Serialize};
use serde_json::{json, Map, Value};
use std::{env, fs, io::{self, Read, Write}, path::{Component, Path, PathBuf}};
use tiny_http::{Header, Method, Request, Response, Server};

const LIMIT: usize = 8 * 1024 * 1024;

#[derive(Default, Serialize, Deserialize)]
struct Workspace {
    version: u64,
    records: Map<String, Value>,
}

fn respond(req: Request, status: u16, mime: &str, body: Vec<u8>) {
    let response = Response::from_data(body).with_status_code(status)
        .with_header(Header::from_bytes("Content-Type", mime).unwrap())
        .with_header(Header::from_bytes("Cache-Control", "no-store").unwrap())
        .with_header(Header::from_bytes("X-Content-Type-Options", "nosniff").unwrap());
    let _ = req.respond(response);
}

fn error(req: Request, status: u16, message: &str) {
    respond(req, status, "application/json", json!({"error":message}).to_string().into_bytes());
}

fn persist(path: &Path, state: &Workspace) -> io::Result<()> {
    let tmp = path.with_extension("tmp");
    let mut file = fs::File::create(&tmp)?;
    serde_json::to_writer(&mut file, state)?;
    file.flush()?;
    file.sync_all()?;
    drop(file);
    fs::rename(tmp, path)
}

fn save(mut req: Request, state: &mut Workspace, path: &Path) {
    let header = |name: &str| req.headers().iter()
        .find(|h| h.field.as_str().as_str().eq_ignore_ascii_case(name))
        .map(|h| h.value.as_str().to_owned());
    let origin = header("Origin");
    let expected = header("Host").map(|host| format!("http://{host}"));
    if origin.is_some() && origin != expected {
        return error(req, 403, "Origin berbeda.");
    }
    if header("Content-Type").as_deref().unwrap_or("").split(';').next() != Some("application/json") {
        return error(req, 415, "Gunakan application/json.");
    }
    let mut body = Vec::new();
    if req.as_reader().take((LIMIT + 1) as u64).read_to_end(&mut body).is_err() {
        return error(req, 400, "Gagal membaca permintaan.");
    }
    if body.len() > LIMIT { return error(req, 413, "Batas ruang demo 8 MiB."); }
    let Ok(mut next) = serde_json::from_slice::<Workspace>(&body) else {
        return error(req, 422, "Format workspace tidak valid.");
    };
    if next.version != state.version {
        return error(req, 409, "Data berubah di tab lain. Muat ulang dan periksa perubahan.");
    }
    if !next.records.iter().all(|(key, value)| !key.is_empty() && value.is_array()) {
        return error(req, 422, "Koleksi harus berupa daftar.");
    }
    next.version += 1;
    if persist(path, &next).is_err() { return error(req, 500, "Penyimpanan gagal."); }
    *state = next;
    respond(req, 200, "application/json", json!({"version":state.version}).to_string().into_bytes());
}

fn static_file(req: Request, root: &Path) {
    let route = req.url().split('?').next().unwrap_or("/").trim_start_matches('/');
    let relative = Path::new(if route.is_empty() { "index.html" } else { route });
    if !relative.components().all(|c| matches!(c, Component::Normal(_))) {
        return error(req, 404, "Halaman tidak ditemukan.");
    }
    let Ok(path) = root.join(relative).canonicalize() else { return error(req, 404, "Halaman tidak ditemukan."); };
    if !path.starts_with(root) { return error(req, 404, "Halaman tidak ditemukan."); }
    let mime = match path.extension().and_then(|v| v.to_str()) {
        Some("html") => "text/html; charset=utf-8", Some("js") => "text/javascript; charset=utf-8",
        Some("css") => "text/css; charset=utf-8", Some("png") => "image/png",
        Some("jpg") => "image/jpeg", Some("woff2") => "font/woff2",
        _ => return error(req, 404, "Aset tidak tersedia."),
    };
    match fs::read(path) {
        Ok(body) => respond(req, 200, mime, body),
        Err(_) => error(req, 404, "Aset tidak ditemukan."),
    }
}

fn main() -> Result<(), Box<dyn std::error::Error + Send + Sync>> {
    let root = Path::new("web").canonicalize()?;
    let folder = PathBuf::from(env::var("PCI_DATA_DIR").unwrap_or_else(|_| "data".into()));
    fs::create_dir_all(&folder)?;
    let path = folder.join("workspace.json");
    let mut state: Workspace = match fs::read(&path) {
        Ok(data) => serde_json::from_slice(&data)?,
        Err(e) if e.kind() == io::ErrorKind::NotFound => Workspace::default(),
        Err(e) => return Err(e.into()),
    };
    let addr = env::var("PCI_BIND").unwrap_or_else(|_| "127.0.0.1:4317".into());
    let server = Server::http(&addr)?;
    println!("PCI ERP tersedia di http://{addr}");
    // One writer per local demo workspace. Check the revision and persist before acknowledgment.
    for req in server.incoming_requests() {
        match (req.method(), req.url()) {
            (&Method::Get, "/api/workspace") => respond(req, 200, "application/json", serde_json::to_vec(&state)?),
            (&Method::Put, "/api/workspace") => save(req, &mut state, &path),
            (&Method::Get, _) => static_file(req, &root),
            _ => error(req, 405, "Metode tidak tersedia."),
        }
    }
    Ok(())
}
