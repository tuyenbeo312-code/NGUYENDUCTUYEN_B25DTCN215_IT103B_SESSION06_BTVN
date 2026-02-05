let libraries = ["Toán", "Văn", "Anh"];
let maxLogin = 3;
let isLogin = false;

while (maxLogin > 0) {
  let username = prompt("Nhập tên đăng nhập:");
  let password = prompt("Nhập mật khẩu:");

  if (username === "admin" && password === "12345") {
    alert("Đăng nhập thành công!");
    isLogin = true;
    break;
  } else {
    maxLogin--;
    alert(`Sai thông tin! Còn ${maxLogin} lần`);
  }
}

if (!isLogin) {
  alert("Tài khoản đã bị khóa");
} else {
  let running = true;

  while (running) {
    let choice = prompt(`
=== QUẢN LÝ THƯ VIỆN ===
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Mời bạn chọn chức năng (1-7):
    `);

    switch (choice) {
      case "1": {
        let input = prompt(
          "Nhập tên sách, cách nhau bằng dấu phẩy (ví dụ: Toán,Văn,Anh)",
        );
        let newBooks = input.split(",");
        let count = 0;
        for (let i = 0; i < newBooks.length; i++) {
          let bookName = newBooks[i].trim();
          if (bookName !== "") {
            libraries.push(bookName);
            count++;
          }
        }
        alert("Đã thêm " + count + " cuốn sách vào thư viện");
        break;
      }

      case "2": {
        console.log("=== DANH SÁCH SÁCH ===");
        for (let i = 0; i < libraries.length; i++) {
          console.log(`${i + 1}. ${libraries[i + 1]}`);
        }
        break;
      }

      case "3": {
        let keyword = prompt("Nhập tên sách cần tìm:");
        let index = libraries.indexOf(keyword);

        if (index !== -1) {
          alert("Tìm thấy tại vị trí " + index);
        } else {
          alert("Không tìm thấy");
        }
        break;
      }

      case "4": {
        let oldName = prompt("Nhập tên sách cũ:");
        let index = libraries.indexOf(oldName);

        if (index !== -1) {
          let newName = prompt("Nhập tên sách mới:");
          libraries[index] = newName;
          alert("Cập nhật thành công");
        } else {
          alert("Sách không tồn tại");
        }
        break;
      }

      case "5": {
        libraries.reverse();
        console.log("=== KỆ SÁCH SAU KHI ĐẢO ===");
        for (let i in libraries) {
          console.log(`${i + 1}: ${libraries[i + 1]}`);
        }
        break;
      }

      case "6": {
        let otherLibrary = ["Sinh", "Sử", "Địa"];
        libraries = libraries.concat(otherLibrary);
        alert("Đã gộp kho sách thành công");
        break;
      }

      case "7": {
        alert("Hẹn gặp lại!");
        running = false;
        break;
      }

      default:
        alert("Lựa chọn không hợp lệ!");
    }
  }
}