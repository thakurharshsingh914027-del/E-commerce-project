const productContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let productsData = [];

document.getElementById("cartCount").innerText = cart.length;

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {

productsData = data;

displayProducts(data);

});


function displayProducts(products){

productContainer.innerHTML="";

products.forEach(product =>{

let card = document.createElement("div");

card.className="product";

card.innerHTML=`

<img src="${product.image}">
<h4>${product.title.substring(0,40)}</h4>
<p>$${product.price}</p>

<button onclick="viewProduct(${product.id})">View</button>

`;

productContainer.appendChild(card);

});

}


searchInput.addEventListener("keyup", ()=>{

let value = searchInput.value.toLowerCase();

let filtered = productsData.filter(p =>
p.title.toLowerCase().includes(value)
);

displayProducts(filtered);

});


categoryFilter.addEventListener("change", ()=>{

let category = categoryFilter.value;

if(category==="all"){
displayProducts(productsData);
}
else{

let filtered = productsData.filter(p => p.category===category);

displayProducts(filtered);

}

});


const modal = document.getElementById("modal");

function viewProduct(id){

let product = productsData.find(p=>p.id===id);

modal.style.display="block";

document.getElementById("modalImg").src = product.image;
document.getElementById("modalTitle").innerText = product.title;
document.getElementById("modalPrice").innerText = "$"+product.price;
document.getElementById("modalDesc").innerText = product.description;

document.getElementById("addCartBtn").onclick = ()=>{

cart.push(product);

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart");

location.reload();

};

}

document.getElementById("close").onclick = ()=>{

modal.style.display="none";

};