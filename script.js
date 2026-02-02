let count = 0;
let remaining = 0;
let userName;
let passWord;
let flag = false;

do {
  userName = prompt("Mời bạn nhập tài khoản:");
  passWord = prompt("Mời bạn nhập mật khẩu:");

  if (userName == "admin" && passWord == "12345") {
    alert("Đăng nhập thành công!");
    flag = true;
  } else if (userName != "admin" && passWord != "12345") {
    count++;
    remaining = 3 - count;
    if (count > 0 && count < 3) {
      alert(
        "Tài khoản sai! Mật khẩu sai! Bạn còn " + remaining + " lần nhập nữa.",
      );
    } else {
      alert("Tài khoản của bạn đã bị khóa!");
    }
  } else if (userName != "admin" && passWord == "12345") {
    count++;
    remaining = 3 - count;
    if (count > 0 && count < 3) {
      alert("Tài khoản sai! Bạn còn " + remaining + " lần nhập nữa.");
    } else {
      alert("Tài khoản của bạn đã bị khóa!");
    }
  } else if (userName == "admin" && passWord != "12345") {
    count++;
    remaining = 3 - count;
    if (count > 0 && count < 3) {
      alert("Mật khẩu sai! Bạn còn " + remaining + " lần nhập nữa.");
    } else {
      alert("Tài khoản của bạn đã bị khóa!");
    }
  }
} while ((userName != "admin" || passWord != "12345") && count < 3);

if (flag) {
  let choice;
  let number;
  let countEven = 0;
  let countOdd = 0;
  let countNumber = 0;

  do {
    choice = +prompt(`
        --- HỆ THỐNG QUẢN TRỊ THƯ VIỆN ---
        1. Phân loại mã số sách(Chẵn/lẻ)
        2. Thiết kế sơ đồ cho sách(Dạng lưới)
        3. Dự toán phí bảo trì sách theo năm
        4. Tìm mã số sách may mắn
        5. Thoát
        Vui lòng nhập lựa chọn của bạn(1-5):
        `);
    switch (choice) {
      case 1:
        while (number !== 0) {
          number = +prompt("Nhập các mã số sách(Nhập 0 để dừng lại):");
          if (isNaN(number)) {
            alert("Vui lòng nhập một số hợp lệ!");
            continue;
          }
          if (number === 0) continue;
          countNumber++;

          if (number % 2 === 0) {
            countEven++;
          } else {
            countOdd++;
          }
        }
        alert("Đã phân loại xong! Hãy xem kết quả tại console(F12)");
        console.log(`
        --- Kết quả phân loại mã sách ---
        - Tông số lượng mã sách đã nhập: ${countNumber}
        - Số mã chẵn(Sách khoa học): ${countEven}
        - Số mã lẻ(Sách nghệ thuật): ${countOdd}
        `);
        break;
      case 2:
        let row = +prompt("Nhập số hàng của kho:");
        let cols = +prompt("Nhập số cột của kho:");

        console.log(`--- Bản đồ kho sách (${row}x${cols}) ---`);

        if (row > 0 && cols > 0 && isNaN(row) && isNaN(cols)) {
          for (let i = 1; i <= row; i++) {
            let line = "";
            for (let j = 1; j <= cols; j++) {
              if (i === j) {
                line += `[${i} - ${j}](Kệ ưu tiên)  `;
              } else {
                line += `[${i} - ${j}]  `;
              }
            }
            console.log(line);
          }
        } else {
          alert("Số hàng và cột phải là số dương!");
        }
        break;
      case 3:
        let bookCount = +prompt("Nhập vào số sách hiện có trong kho: ");
        let maintenance = +prompt("Nhập vào phí bảo trì cho một cuốn sách: ");
        let year = +prompt("Nhập số năm dự toán: ");
        let totalMaintenance = maintenance * bookCount;

        console.log(`
            --- Dự toán phí bản trì sách theo năm ---
            `);

        for (let i = 1; i <= year; i++) {
          console.log(`
            Năm ${i}: ${totalMaintenance} VNĐ (Đơn giá: ${maintenance}/cuốn)
            `);
          maintenance += (maintenance * 10) / 100;
          totalMaintenance += (totalMaintenance * 10) / 100;
        }
        break;
      case 4:
        let n = prompt(
          "Bạn muốn kiểm tra các mã sách từ 1 đến bao nhiêu? (Nhập N):",
        );
        console.log("Mã sách may mắn:");

        for (let i = 1; i <= n; i++) {
          if (i % 3 === 0 && i % 5 !== 0) {
            console.log(i);
          }
        }
        break;
      case 5:
        alert("Hệ thống đang đăng xuất...Hẹn gặp lại bạn!");
        break;
      default:
        alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
        break;
    }
  } while (choice !== 5);
}
