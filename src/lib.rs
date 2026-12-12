//! Perhitungan domain yang digunakan oleh browser melalui WebAssembly.
#[no_mangle]
pub extern "C" fn quote_total(quantity: f64, unit_price: f64, discount_percent: f64, fees: f64) -> f64 {
    (quantity * unit_price * (1.0 - discount_percent / 100.0) + fees).round()
}

#[no_mangle]
pub extern "C" fn percent_of(value: f64, base: f64) -> f64 {
    if base == 0.0 { 0.0 } else { 100.0 * value / base }
}

#[no_mangle]
pub extern "C" fn roll_length(media_width: f64, width: f64, height: f64, gap: f64, quantity: f64) -> f64 {
    if width <= 0.0 || height <= 0.0 || gap < 0.0 || quantity <= 0.0 { return 0.0; }
    let across = ((media_width + gap) / (width + gap)).floor();
    if across < 1.0 { return -1.0; }
    let rows = (quantity / across).ceil();
    (rows * height + (rows - 1.0) * gap) / 100.0
}

#[no_mangle]
pub extern "C" fn net_requirement(gross: f64, safety: f64, free_stock: f64, incoming: f64) -> f64 {
    (gross + safety - free_stock - incoming).max(0.0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn dtf_mockup() {
        let net = quote_total(10.0, 25000.0, 0.0, 0.0);
        let profit = net - 200000.0;
        assert_eq!(net, 250000.0);
        assert_eq!(percent_of(profit, net), 20.0);
        assert_eq!(percent_of(profit, 200000.0), 25.0);
        assert_eq!(quote_total(50.0, 23000.0, 5.0, 5000.0), 1097500.0);
    }

    #[test]
    fn gang_sheet_and_material_shortage() {
        assert_eq!(roll_length(60.0, 20.0, 30.0, 0.0, 10.0), 1.2);
        assert_eq!(roll_length(20.0, 21.0, 30.0, 0.0, 1.0), -1.0);
        assert_eq!(net_requirement(52.0, 5.0, 20.0, 10.0), 27.0);
        assert_eq!(net_requirement(1.0, 1.0, 10.0, 0.0), 0.0);
    }
}
