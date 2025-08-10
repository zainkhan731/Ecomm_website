// const loginBtn = document.querySelector(".loginBtn");
// const loginForm = document.getElementById("loginForm");
// const signForm = document.getElementById("signForm");

// loginBtn.addEventListener("click", (event) => {
//   if(event.target.classList.contains("login")) {
//     // Login pe click, toggle login form
//     if(loginForm.style.display === "block") {
//       loginForm.style.display = "none";  // Hide if visible
//     } else {
//       loginForm.style.display = "block"; // Show if hidden
//       signForm.style.display = "none";   // Hide sign form
//     }
//   } 
//   else if(event.target.classList.contains("sign")) {
//     // Sign pe click, toggle sign form
//     if(signForm.style.display === "block") {
//       signForm.style.display = "none";   // Hide if visible
//     } else {
//       signForm.style.display = "block";  // Show if hidden
//       loginForm.style.display = "none";  // Hide login form
//     }
//   }
// });


// showtime 
let showTime = document.querySelector(".showTime");
const showtimeDate = () => ({
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    year: "numeric",
    month: "long",
    day: "numeric"
});
setInterval(() => {
    let date = new Date();
    showTime.textContent = date.toLocaleString("en-pk", showtimeDate());
}, 1000);


// store data 
const cardsContainer = document.querySelector(".cards");
const cartCountEl = document.querySelector(".cart-count");
let cartCount = 0;
let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

let apiUrl = 'https://dummyjson.com/products/search?q=phone';

const productData = async () => {
    try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        data.products.forEach(product => {
            const card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `
                <img src="${product.thumbnail}" alt="${product.title}">
                <div class="card-body">
                    <h3>${product.title}</h3>
                    <p>Price: Rs. ${product.price}</p>
                    <button class="add-to-cart">Add to Cart</button>
                </div>
            `;

            const addToCartBtn = card.querySelector(".add-to-cart");
            addToCartBtn.addEventListener("click", () => {
                cartItems.push(product); // Add product to array
                localStorage.setItem("cartItems", JSON.stringify(cartItems)); // Save to localStorage

                cartCount ++;
                cartCountEl.textContent = cartCount;
            });

            cardsContainer.appendChild(card);
        });

        // Update count if items already in localStorage
        cartCount = cartItems.length;
        cartCountEl.textContent = cartCount;

    } catch (error) {
        console.log("API Error", error);
    }
}

productData();
