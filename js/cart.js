let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cartItems");

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

let div = document.createElement("div");

div.className="cart-item";

div.innerHTML = `

<span>${item.title.substring(0,30)}</span>

<span>$${item.price}</span>

<button onclick="removeItem(${index})">Remove</button>

`;

cartContainer.appendChild(div);

});

document.getElementById("totalPrice").innerText =
"Total: $" + total.toFixed(2);


function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}