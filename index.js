export const products = [
  {
    id: 1,
    name: "Laptop",
    price: 1500,
    description: "A high-performance laptop for all your needs.",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 700,
    description: "A modern smartphone with an excellent camera.",
  },
  {
    id: 3,
    name: "Headphones",
    price: 200,
    description: "Noise-cancelling headphones for better focus.",
  },
];

import { products as initialProducts } from "./data.js";
import productTemplate from "./templates/product.hbs";

const list = document.getElementById("product-list");
const form = document.getElementById("add-form");

let products = [...initialProducts];

function render() {
  list.innerHTML = products.map((product) => productTemplate(product)).join("");
}

render();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const newProduct = {
    id: Date.now(),
    name: formData.get("name"),
    price: formData.get("price"),
    description: formData.get("description"),
  };

  products.push(newProduct);
  render();
  form.reset();
});

list.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete-btn")) return;

  const item = e.target.closest(".product");
  const id = Number(item.dataset.id);

  products = products.filter((product) => product.id !== id);
  render();
});
