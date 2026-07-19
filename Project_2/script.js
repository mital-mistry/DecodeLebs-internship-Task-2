// ===============================
// Shopping Cart
// ===============================

let cart = [];

const cartButtons = document.querySelectorAll(".cart-btn");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");

const checkoutBtn = document.getElementById("checkout-btn");
const modal = document.getElementById("checkout-modal");
const closeBtn = document.querySelector(".close");
const placeOrderBtn = document.getElementById("place-order");

// ===============================
// Add Item To Cart
// ===============================

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existing = cart.find(item => item.name === name);

        if(existing){
            existing.quantity++;
        }
        else{
            cart.push({
                name:name,
                price:price,
                quantity:1
            });
        }

        updateCart();

    });

});

// ===============================
// Update Cart
// ===============================

function updateCart(){

    cartItems.innerHTML = "";

    if(cart.length===0){

        cartItems.innerHTML="<p>Your cart is empty.</p>";
        total.innerText="0";
        return;

    }

    let totalPrice=0;

    cart.forEach((item,index)=>{

        totalPrice += item.price*item.quantity;

        const div=document.createElement("div");

        div.classList.add("cart-item");

        div.innerHTML=`

        <div>

        <h4>${item.name}</h4>

        <p>₹${item.price} × ${item.quantity}</p>

        </div>

        <div>

        <button onclick="decreaseQuantity(${index})">➖</button>

        <button onclick="increaseQuantity(${index})">➕</button>

        <button class="remove-btn"
        onclick="removeItem(${index})">
        Remove
        </button>

        </div>

        `;

        cartItems.appendChild(div);

    });

    total.innerText=totalPrice;

}

// ===============================
// Increase Quantity
// ===============================

function increaseQuantity(index){

    cart[index].quantity++;

    updateCart();

}

// ===============================
// Decrease Quantity
// ===============================

function decreaseQuantity(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }
    else{

        cart.splice(index,1);

    }

    updateCart();

}

// ===============================
// Remove Item
// ===============================

function removeItem(index){

    cart.splice(index,1);

    updateCart();

}

// ===============================
// Checkout
// ===============================

checkoutBtn.addEventListener("click",()=>{

    if(cart.length===0){

        alert("Your cart is empty!");

        return;

    }

    modal.style.display="flex";

});

// ===============================
// Close Modal
// ===============================

closeBtn.addEventListener("click",()=>{

    modal.style.display="none";

});

window.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.style.display="none";

    }

});

// ===============================
// Place Order
// ===============================

placeOrderBtn.addEventListener("click",()=>{

    const name=document.getElementById("customer-name").value.trim();

    const phone=document.getElementById("customer-phone").value.trim();

    const address=document.getElementById("customer-address").value.trim();

    if(name==="" || phone==="" || address===""){

        alert("Please fill all details.");

        return;

    }

    let payment=document.querySelector('input[name="payment"]:checked').parentElement.innerText;

    alert(

`🎉 Order Placed Successfully!

Customer : ${name}

Phone : ${phone}

Payment : ${payment}

Total : ₹${total.innerText}

Thank You For Visiting Brew Haven ☕`

    );

    cart=[];

    updateCart();

    modal.style.display="none";

    document.getElementById("customer-name").value="";
    document.getElementById("customer-phone").value="";
    document.getElementById("customer-address").value="";

});

// ===============================
// Footer Year
// ===============================

document.querySelector("footer p").innerHTML =
`© ${new Date().getFullYear()} Brew Haven Coffee Shop. All Rights Reserved.`;