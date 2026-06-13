let cart = [];

function addToCart(name, price){

    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " Added To Cart");
}

function updateCart(){

    let cartItems =
    document.getElementById("cart-items");

    let cartCount =
    document.getElementById("cart-count");

    let totalBox =
    document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        cartItems.innerHTML += `
        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>
                <p>Rs. ${item.price}</p>
            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${index})">
            Delete
            </button>

        </div>
        `;
    });

    if(cart.length === 0){

        cartItems.innerHTML =
        "<p>No Item Added</p>";
    }

    cartCount.innerText =
    cart.length;

    totalBox.innerText =
    "Total : Rs. " + total;
}

function removeItem(index){

    cart.splice(index,1);

    updateCart();
}

function sendWhatsApp(){

    if(cart.length === 0){

        alert("Please Add Items First");

        return;
    }

    let total = 0;

    let message =
    "🛒 MFF Order Now\n\n";

    cart.forEach((item)=>{

        message +=
        item.name +
        " - Rs." +
        item.price +
        "\n";

        total += item.price;
    });

    message +=
    "\n💰 Total Bill: Rs." +
    total;

    let phone =
    "923070713620";

    let url =
    "https://wa.me/" +
    phone +
    "?text=" +
    encodeURIComponent(message);

    window.open(url,"_blank");
}