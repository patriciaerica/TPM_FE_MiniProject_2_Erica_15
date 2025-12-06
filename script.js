// Dummy Data
let products = [
  {
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 799000,
    desc: "Compact wireless earbuds with noise cancelling.",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Yoga Mat",
    category: "Fitness",
    price: 340000,
    desc: "Non-slip yoga mat for exercise.",
    photo: "https://via.placeholder.com/150",
  },
];

// Menampilkan produk di index.html
function loadProducts() {
  const list = document.getElementById("product-list");
  if (!list) return;

  list.innerHTML = "";

  products.forEach((p) => {
    list.innerHTML += `
            <div class="card">
                <img src="${p.photo}">
                <h3>${p.name}</h3>
                <p><b>Category:</b> ${p.category}</p>
                <p><b>Price:</b> Rp ${p.price.toLocaleString()}</p>
                <p>${p.desc}</p>
            </div>
        `;
  });
}

loadProducts();

// Tambah Produk — dari add.html
const form = document.getElementById("addForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let newProduct = {
      name: document.getElementById("name").value,
      category: document.getElementById("category").value,
      price: Number(document.getElementById("price").value),
      desc: document.getElementById("desc").value,
      photo: "https://via.placeholder.com/150",
    };

    products.push(newProduct);
    alert("Produk berhasil ditambahkan!");

    window.location.href = "index.html";
  });
}
