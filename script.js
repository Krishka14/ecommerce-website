let total = 0;

function addToCart(product, price){

    let li = document.createElement("li");

    li.textContent = product + " - ₹" + price;

    document.getElementById("cartItems").appendChild(li);

    total = total + price;

    document.getElementById("total").textContent =
        "Total: ₹" + total;
}