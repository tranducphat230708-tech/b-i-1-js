function xemGia() {
    let qua = document.getElementById("tenQua").value.trim().toLowerCase();
    let gia = "";

    switch (qua) {
        case "ổi":
        case "dưa hấu":
            gia = "20000 VNĐ/kg";
            break;
        case "táo":
        case "xoài":
            gia = "30000 VNĐ/kg";
            break;
        case "cam":
        case "chôm chôm":
            gia = "40000 VNĐ/kg";
            break;
        case "măng cụt":
            gia = "50000 VNĐ/kg";
            break;
        default:
            gia = "Không tìm thấy loại hoa quả này!";
    }

    document.getElementById("ketQua").innerText = gia;
}