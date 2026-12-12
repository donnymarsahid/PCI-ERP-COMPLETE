// Rincian berulang per record. Awalan # menandakan angka nonnegatif.
const worksheets={
 '1/4':['Cakupan akses','Brand,Cabang,Modul,Aksi,Tampil HPP','PCI,Bungur,Katalog & Harga,Lihat,Tidak'],
 '2/4':['Tahap rute','Urutan,Komponen,Proses,Pelaksana,#Durasi menit','1,Kaos polos,Siapkan bahan,Vendor,30'],
 '3/1':['Daftar PIC','Nama PIC,Peran,Kanal,Kontak,Izin','Rika,Pembelian,Email,rika@example.com,Transaksi'],
 '4/1':['Alokasi pemenuhan','SKU varian,Cabang pelaksana,Gudang,Metode,#Jumlah','DTF-MTR,Bungur,Gudang pusat,Internal,1'],
 '4/2':['Item quotation','SKU,Spesifikasi,Satuan,#Jumlah,#Harga satuan','DTF-MTR,Cetak 60 cm,meter,10,25000'],
 '5/3':['Checklist preflight','Aspek,Standar,Temuan,Keputusan,Pemeriksa','Resolusi,300 DPI,300 DPI,Lolos,Desainer'],
 '5/4':['Catatan proof','Versi,Area,Permintaan pelanggan,Tanggapan,PIC','v2,Logo depan,Cek ukuran A4,Sesuai brief,Rika'],
 '6/1':['Instruksi tahap','Urutan,Stasiun,Instruksi,PIC,Bukti keluar','1,DTF-01,Cetak file rilis,Bima,Foto batch'],
 '6/7':['Batch anak','Kode batch,Varian,Lini,#Jumlah,Tujuan','BT-A,Jersey M,Sublimasi,12,QC'],
 '7/1':['Komponen BOM','SKU komponen,Satuan,#Jumlah per unit,#Waste persen,Pelaksana','KAOS-PLS-M,pcs,1,0,Vendor'],
 '7/7':['Log operator','Operator,Stasiun,#Menit kerja,#Hasil baik,#Reject','Bima,DTF-01,60,48,2'],
 '8/3':['Slot kerja','Mesin,Operator,Mulai,Selesai,#Menit setup','DTF-01,Bima,09.00,10.30,10'],
 '9/3':['Tahap maklon','Komponen,Proses,Bukti,#Jumlah,#Tarif satuan','Jersey M,Jahit,Foto progres,24,15000'],
 '10/3':['Baris PO','SKU bahan,Satuan,#Jumlah,#Harga satuan,Gudang tujuan','PET-060,roll,5,850000,Bungur'],
 '10/4':['Lot penerimaan','Lot,Bin,Satuan,#Diterima,#Ditolak','PET-012,BG-A01,roll,3,0'],
 '11/7':['Hitung per bin','SKU,Lot,Bin,#Saldo buku,#Hitung fisik','PET-060,PET-012,BG-A01,150,148'],
 '12/3':['Sampel inspeksi','Nomor sampel,Karakteristik,Standar,Hasil,Keputusan','S-01,Warna,Proof v2,Sesuai,Lolos'],
 '13/1':['Isi per koli','Koli,SKU varian,Tujuan,#Jumlah,#Berat kg','K-01,KCS-HTM-M-A4,Jakarta,12,3'],
 '13/7':['Alokasi alamat','Penerima,Alamat,Kota,#Jumlah,Kontak','PIC Event,Lokasi acara contoh,Jakarta,20,PIC lokasi'],
 '14/3':['Rincian biaya','Komponen,Referensi,Satuan,#Pemakaian,#Biaya satuan','Film PET,OUT-001,meter,50,12000'],
 '15/2':['Distribusi akun','Kode akun,Pusat biaya,Uraian,#Debit,#Kredit','1101,Workshop,Penerimaan,500000,0'],
 '16/2':['Alokasi invoice','Invoice,Pelanggan,#Saldo terbuka,#Dialokasikan','INV-0128,PT Maju Contoh,1250000,500000'],
 '16/4':['Detail settlement','Order eksternal,#Bruto,#Komisi,#Voucher penjual,#Netto bank','EXT-001,150000,2000,1000,147000'],
 '17/7':['Komponen slip','Komponen,Dasar,#Kuantitas,#Penambah,#Pengurang','Gaji pokok,Periode bulanan,1,5000000,0'],
 '18/4':['Pekerjaan teknisi','Komponen,Tindakan,Hasil uji,Teknisi,#Menit','Printhead,Cleaning,Nozzle sesuai,Raka,30'],
 '19/3':['Rencana kanal','Kanal,Audiens,Konten,#Anggaran,Indikator','Website,Reseller,Banner DTF,750000,Repeat order'],
 '20/3':['Bukti pemeriksaan','Aspek,Dokumen,Hasil,Pemeriksa,Catatan','Margin,DTF-v3,Sesuai,Owner,Lihat simulasi']
};
function lineSchema(key){
 const spec=worksheets[key];
 return spec?spec[1].split(',').map((name,i)=>({label:name.replace(/^#/,''),type:name.startsWith('#')?'number':'text',example:spec[2].split(',')[i]})):[];
}
function lineEditor(key,r){
 const cols=lineSchema(key),rows=r.lines||[];
 return `<section class="panel"><div class="section-head"><div><h2>${esc(worksheets[key][0])}</h2><p>${rows.length} baris rincian untuk ${esc(recordLabel(ctx.s,r))}.</p></div>${btn('addLine',icon('plus',14)+' Tambah baris','btn accent')}</div>${rows.map((row,i)=>`<fieldset class="linecard"><legend>Baris ${i+1}</legend><div class="field-grid">${cols.map(c=>`<label class="field"><span>${esc(c.label)}</span><input required data-line="${i}" data-column="${esc(c.label)}" value="${esc(row[c.label])}" type="${c.type}" ${c.type==='number'?'min="0" step="any"':''} placeholder="${esc(c.example)}"></label>`).join('')}</div>${btn('removeLine','Hapus baris','btn quiet',`data-i="${i}"`)}</fieldset>`).join('')||'<p>Tambahkan rincian untuk mendokumentasikan komponen, alokasi atau bukti pekerjaan.</p>'}</section>`;
}
function checkLines(r,key){
 const cols=lineSchema(key);
 if(!cols.length||!r.lines?.length)return '';
 for(const [i,row] of r.lines.entries()){
  for(const c of cols){
   const value=String(row[c.label]??'').trim();
   if(!value||(c.type==='number'&&(!Number.isFinite(Number(value))||+value<0)))return 'Periksa '+c.label+' pada rincian baris '+(i+1)+'.';
  }
  if(key==='16/2'&&+row.Dialokasikan>+row['Saldo terbuka'])return 'Alokasi melampaui saldo invoice pada baris '+(i+1)+'.';
 }
 const sum=col=>r.lines.reduce((n,row)=>n+Number(row[col]),0);
 if(key==='4/1'&&sum('Jumlah')>Number(r.fields.Jumlah))return 'Total alokasi pemenuhan melampaui jumlah pada order.';
 if(key==='16/2'&&sum('Dialokasikan')>Number(r.fields.Diterima))return 'Total alokasi invoice melebihi penerimaan.';
 if(key==='15/2'&&(sum('Debit')!==sum('Kredit')||sum('Debit')!==Number(r.fields.Debit)))return 'Rincian jurnal harus seimbang dan cocok dengan nilai jurnal.';
 return '';
}
