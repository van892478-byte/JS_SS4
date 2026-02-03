let loginAttempts = 0;
let isLoggedIn = false;

while (loginAttempts < 3) {
    let username = prompt("Mời bạn nhập tài khoản (admin):");
    let password = prompt("Mời bạn nhập mật khẩu (12345):");

    if (username === "admin" && password === "12345") {
        alert("Đăng nhập thành công!");
        isLoggedIn = true;
        break; 
    } else {
        loginAttempts++;
        let remaining = 3 - loginAttempts;
        alert(`Sai thông tin! Bạn còn ${remaining} lần thử.`);
    }
}
if (isLoggedIn) {
    let choice;
    do {
        let menu = "--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN ---\n" +
                   "1. Phân loại mã số sách (Chẵn/Lẻ)\n" +
                   "2. Thiết kế sơ đồ kho sách (Dạng lưới)\n" +
                   "3. Dự toán phí bảo trì sách theo năm\n" +
                   "4. Tìm mã số sách may mắn\n" +
                   "5. Thoát\n" +
                   "Vui lòng nhập lựa chọn (1-5):";
        
        choice = Number(prompt(menu));

        switch (choice) {
            case 1:
                {
                    let totalBooks = 0;
                    let evenBooks = 0; 
                    let oddBooks = 0;
                    alert("Chức năng 1: Nhập mã sách (Nhập 0 để dừng)");
                    
                    while (true) {
                        let bookId = Number(prompt("Nhập mã số sách:"));
                        if (isNaN(bookId)) {
                            alert("Vui lòng nhập số!");
                            continue;
                        }
                        if (bookId === 0) break;

                        totalBooks++;
                        if (bookId % 2 === 0) evenBooks++;
                        else oddBooks++;
                    }
                    console.log(`Tổng: ${totalBooks}, Chẵn: ${evenBooks}, Lẻ: ${oddBooks}`);
                    alert(`Đã xong! Kiểm tra Console (F12)`);
                }
                break;

            case 2:
                {
                    let rows = Number(prompt("Nhập số hàng:"));
                    let cols = Number(prompt("Nhập số cột:"));
                    
                    if (rows > 0 && cols > 0) {
                        console.log(`--- Sơ đồ ${rows}x${cols} ---`);
                        for (let i = 1; i <= rows; i++) {
                            let rowString = "";
                            for (let j = 1; j <= cols; j++) {
                                let label = `[${i}-${j}]`;
                                if (i === j) label += "*";
                                rowString += label + " ";
                            }
                            console.log(rowString);
                        }
                        alert("Đã vẽ sơ đồ ra Console (F12)");
                    } else {
                        alert("Số hàng/cột phải lớn hơn 0");
                    }
                }
                break;

            case 3:
                {
                    let sl = Number(prompt("Số lượng sách:"));
                    let gia = Number(prompt("Phí bảo trì 1 cuốn:"));
                    let nam = Number(prompt("Số năm dự tính:"));

                    if (!isNaN(sl) && !isNaN(gia) && !isNaN(nam)) {
                        console.log("--- Bảng dự toán ---");
                        for (let y = 1; y <= nam; y++) {
                            let tongPhi = sl * gia;
                            console.log(`Năm ${y}: ${tongPhi.toLocaleString()} VNĐ`);
                            gia = gia * 1.1;
                        }
                        alert("Xem kết quả tại Console (F12)");
                    } else {
                        alert("Dữ liệu không hợp lệ");
                    }
                }
                break;

            case 4:
                {
                    let n = Number(prompt("Tìm từ 1 đến N. Nhập N:"));
                    if (n > 0) {
                        let count = 0;
                        let list = "";
                        for (let i = 1; i <= n; i++) {
                            if (i % 3 === 0 && i % 5 !== 0) {
                                list += i + " ";
                                count++;
                            }
                        }
                        console.log("Số may mắn: " + list);
                        alert(`Tìm thấy ${count} số. Xem Console để biết chi tiết.`);
                    } else {
                        alert("N phải lớn hơn 0");
                    }
                }
                break;

            case 5:
                alert("Đang thoát chương trình...");
                break;

            default:
                alert("Chọn sai rồi, nhập lại từ 1-5 nhé!");
        }

    } while (choice !== 5);

} else {
    alert("Bạn không thể truy cập hệ thống do đăng nhập thất bại.");
}