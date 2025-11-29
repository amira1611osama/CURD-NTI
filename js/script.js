const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productDiscount = document.getElementById("productDiscount");
const productQuantity = document.getElementById("productQuantity");
const addProductBtn = document.getElementById("addProductBtn");
const total = document.getElementById("total");
let productContainer = [];

let updateIndex = null;

if (localStorage.getItem("product")) {
  productContainer = JSON.parse(localStorage.getItem("product"));
  disPlayProduct();
}

addProductBtn.addEventListener("click", function () {
  clearErrors();

  if (validateInputs()) {
    let product = {
      name: productName.value,
      category: productCategory.value,
      price: productPrice.value,
      discount: productDiscount.value,
      quantity: productQuantity.value,
      total: total.innerHTML,
    };

    if (updateIndex === null) {
      productContainer.push(product);
    } else {
      productContainer[updateIndex] = product;
      updateIndex = null;
      addProductBtn.innerHTML = "Add Product";
      addProductBtn.classList.remove("btn-warning");
      addProductBtn.classList.add("btn-outline-success");
    }

    localStorage.setItem("product", JSON.stringify(productContainer));
    disPlayProduct();
    clearInput();
  }
});

function disPlayProduct() {
  let cartoona = ``;
  for (let i = 0; i < productContainer.length; i++) {
    cartoona += `
      <tr>
        <td>${i + 1}</td>
        <td>${productContainer[i].quantity}</td>
        <td>${productContainer[i].name}</td>
        <td>${productContainer[i].category}</td>
        <td>${productContainer[i].price}</td>
        <td>${productContainer[i].discount}</td>
        <td>${productContainer[i].total}</td>
        <td>
          <button class="btn btn-outline-success" onclick="editProduct(${i})">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
        </td>
        <td>
          <button class="btn btn-outline-danger" onclick="deleteProduct(${i})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>`;
  }
  document.getElementById("showData").innerHTML = cartoona;
}

function deleteProduct(index) {
  productContainer.splice(index, 1);
  localStorage.setItem("product", JSON.stringify(productContainer));
  disPlayProduct();
}


function editProduct(index) {
  let product = productContainer[index];
  productName.value = product.name;
  productCategory.value = product.category;
  productPrice.value = product.price;
  productDiscount.value = product.discount;
  productQuantity.value = product.quantity;
  total.innerHTML = product.total;

  updateIndex = index;

  addProductBtn.innerHTML = "Update Product";
  addProductBtn.classList.remove("btn-outline-success");
  addProductBtn.classList.add("btn-warning");
}








function getTotal() {
  if (productPrice.value !== "") {
    let result = Number(productPrice.value) - Number(productDiscount.value);
    total.innerHTML = result;
  } else {
    total.innerHTML = 0;
  }
}

function clearInput() {
  productName.value = "";
  productCategory.value = "";
  productPrice.value = "";
  productDiscount.value = "";
  productQuantity.value = "";
  total.innerHTML = "0";
}

function validateInputs() {
  let valid = true;

  if (productName.value.trim() === "") {
    showError("nameError");
    valid = false;
  }
  if (productCategory.value.trim() === "") {
    showError("categoryError");
    valid = false;
  }
  if (productPrice.value.trim() === "") {
    showError("priceError");
    valid = false;
  }
  if (productQuantity.value.trim() === "") {
    showError("quantityError");
    valid = false;
  }

  return valid;
}

function showError(id) {
  document.getElementById(id).style.display = "block";
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((el) => (el.style.display = "none"));
}
