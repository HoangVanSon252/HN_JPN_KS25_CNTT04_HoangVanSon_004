const menus = [
  {
    id: 1,
    name: "PUBG",
    price: 100000,
    category: "Hành động",
    publisher: "Sony",
    quantity: 1,
  },
  {
    id: 2,
    name: "Liên Quân",
    price: 120000,
    category: "Chiến thuật",
    publisher: "From Software",
    quantity: 1,
  },
  {
    id: 3,
    name: "Tốc chiến",
    price: 200000,
    category: "Visual Novel",
    publisher: "Nintendo",
    quantity: 1,
  },
];

const addGame = (menu) => {
  const id = +prompt("Nhập id:");
  const checkId = menu.find((idGame) => idGame.id === id);
  if (checkId) {
    alert("ID đã tồn tại, vui lòng chọn ID khác");
    const id = +prompt("Nhập id:");
  }
  const name = prompt("Nhập tên Game:");
  const checkName = menu.find((nameGame) => nameGame.name === name);
  if (checkName || name == "") {
    alert("Tên Game đã tồn tại trong cửa hàng hoặc tên không hợp lệ");
    const name = prompt("Nhập tên Game:");
  }
  const price = +prompt("Nhập giá Game:");
  if (price <= 0 || isNaN(price)) {
    alert("Giá game phải là số nguyên dương");
    const price = +prompt("Nhập giá Game:");
  }
  const category = prompt(
    "Nhập thể loại Game(Hành động, Chiến thuật, Visual Novel):",
  );
  if (category === "") {
    alert("Thể loại Game không hợp lệ");
    const category = prompt("Nhập thể loại Game:");
  }
  const publisher = prompt("Nhập nhà phát hành Game:");
  if (category === "") {
    alert("Thể loại Game không hợp lệ");
    const category = prompt("Nhập thể loại Game:");
  }
  const quantity = +prompt("Nhập số lượng Game:");
  if (quantity < 0 || isNaN(quantity)) {
    alert("Số lượng phải là số nguyên dương");
  }
  menu.push({
    id: id,
    name: name,
    price: price,
    category: category,
    publisher: publisher,
    quantity: quantity,
  });
  alert(`Đã thêm game ${name} vào cửa hàng`);
};

const showGame = (menu) => {
  const showMenu = menu.forEach((element) => {
    console.log(
      `${element.id} | ${element.name} | ${element.price} | ${element.category} | ${element.publisher} | ${element.quantity}`,
    );
  });
};

const updateInformation = (menu) => {
  const name = prompt("Nhập tên muốn cập nhật");
  const checkName = menus.findIndex((el) => el.name === name);
  if (checkName !== -1) {
    const price = +prompt("Nhập giá Game:");
    if (price <= 0 || isNaN(price)) {
      alert("Giá game phải là số nguyên dương");
      const price = +prompt("Nhập giá Game:");
    } else {
      menu[checkName].price = price;
    }
    const category = prompt(
      "Nhập thể loại Game(Hành động, Chiến thuật, Visual Novel):",
    );
    if (category === "") {
      alert("Thể loại Game không hợp lệ");
      const category = prompt("Nhập thể loại Game:");
    } else {
      menu[checkName].category = category;
    }
    const publisher = prompt("Nhập nhà phát hành Game:");
    if (publisher === "") {
      alert("Thể loại Game không hợp lệ");
      const publisher = prompt("Nhập thể loại Game:");
    } else {
      menu[checkName].publisher = publisher;
    }
    const quantity = +prompt("Nhập số lượng Game:");
    if (quantity < 0 || isNaN(quantity)) {
      alert("Số lượng phải là số nguyên dương");
    } else {
      menu[checkName].quantity = quantity;
    }
  } else {
    alert("Game chưa tồn tại trong cửa hàng!");
  }
  alert("cap nhat thanh cong");
};

const deleteGame = (menu) => {
  const name = prompt("Nhập tên muốn xóa");
  const checkName = menu.findIndex((el) => el.name === name);

  if (checkName !== -1) {
    const confirmDelete = prompt(
      "Bạn có chắc chắn muốn xóa game không? (yes/no)",
    ).toLowerCase();

    if (confirmDelete === "yes") {
      // Sửa: Truyền chỉ số index vào splice
      menu.splice(checkName, 1);
      alert("Đã xóa game thành công!");
    } else {
      alert("Game sẽ không bị xoá khỏi cửa hàng");
    }
  } else {
    alert("Tên game không tồn tại");
  }
};
const upDatePublisher = (menu) => {
  const publisher = prompt("Nhập hãng muốn cập nhật");
  const checkPublisher = menus.findIndex((el) => el.publisher === publisher);
  if (checkPublisher !== -1) {
    const publisher = +prompt("Nhập hãng Game mới:");
    menus[checkPublisher] = publisher;
  } else {
    alert("Game chưa tồn tại trong cửa hàng!");
  }
  alert("cap nhat thanh cong");
};

const searchGame = (menu) => {
  const name = prompt("Nhập tên game muốn tìm:");
  const index = menu.findIndex((el) => el.name === name);

  if (index !== -1) {
    const game = menu[index];
    console.log(
      `Tìm thấy: ${game.name}, Giá: ${game.price}, Thể loại: ${game.category}, Hãng: ${game.publisher}`,
    );
  } else {
    alert("Không tồn tại game này trong hệ thống.");
  }
};

const sortGame = () => {};
let choice;
do {
  choice = +prompt(`
        1.Thêm Game
        2. Hiển thị danh sách Game
        3. Cập nhật thông tin Game theo tên
        4. Xóa Game theo tên
        5.Cập nhật hãng Game
        6.Tìm kiếm Game theo tên
        7. Sắp xếp Game theo giá
        8.Bán Game
        0.Thoát
        `);
  switch (choice) {
    case 1:
      addGame(menus);
      break;
    case 2:
      showGame(menus);
      break;
    case 3:
      updateInformation(menus);
      break;
    case 4:
      deleteGame(menus);
      break;
    case 5:
      upDatePublisher(menus);
      break;
    case 6:
      searchGame(menus);
      break;
    case 7:
      sortGame(menus);
      break;
    case 8:
      break;
    case 0:
      break;
  }
} while (choice !== 0);
