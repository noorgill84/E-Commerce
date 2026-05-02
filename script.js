function toggleMenu(){
    let nav= document.getElementById("navLinks");
    nav.style.display=nav.style.display === "flex" ? "none" : "flex";
}
let cart= JSON.parse(localStorage.getItem("cart")) || [];
function addToCart(name,price) {
    cart.push({name,price});
    localStorage.setItems("cart", JSON.stringify(cart));
    alert("Added to cart");
}
function loadCart(){
    let list= document.getElementById("cartItems");
    if(list) {
        list.innerHTML= "";
        cart.forEach(item => {
            let li= document.createElement("li");
            li.innerText= item.name + " - ₹" + item.price;
            list.appendChild(li);
        } );
    }
}
loadCart();