// =====================
// LOAD PRODUCTS
// =====================
fetch("/api/products")
.then(res=>{
    if(!res.ok){
        throw new Error("Failed to load products");
    }
    return res.json();
})
.then(products=>{

    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(product=>{

        const card = document.createElement("div");
        card.className = "card";

        const image = product.image || "no-image.png";
        const name = product.name || "No Name";
        const price = product.price || 0;
        const description = product.description || "";
        const demo = product.demo_link || "#";

        card.innerHTML = `
            <img src="${image}" alt="${name}">
            <h3>${name}</h3>
            <p class="price">₱${price}</p>
            <p>${description}</p>

            <a href="${demo}" target="_blank">
                <button class="demo-btn">View Demo</button>
            </a>

            <button onclick="buy(${product.id})">Buy Now</button>
        `;

        container.appendChild(card);

    });

})
.catch(err=>{
    console.error(err);
    document.getElementById("products").innerHTML =
    "<p>Failed to load products.</p>";
});


// =====================
// BUY FUNCTION
// =====================
// =====================
// LOAD PRODUCTS
// =====================
fetch("/api/products")
.then(res=>{
    if(!res.ok){
        throw new Error("Failed to load products");
    }
    return res.json();
})
.then(products=>{

    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(product=>{

        const card = document.createElement("div");
        card.className = "card";

        const image = product.image || "no-image.png";
        const name = product.name || "No Name";
        const price = product.price || 0;
        const description = product.description || "";
        const demo = product.demo_link || "#";

        card.innerHTML = `
            <img src="${image}" alt="${name}">
            <h3>${name}</h3>
            <p class="price">₱${price}</p>
            <p>${description}</p>

            <a href="${demo}" target="_blank">
                <button class="demo-btn">View Demo</button>
            </a>

            <button onclick="buy(${product.id})">Buy Now</button>
        `;

        container.appendChild(card);

    });

})
.catch(err=>{
    console.error(err);
    document.getElementById("products").innerHTML =
    "<p>Failed to load products.</p>";
});


// =====================
// BUY FUNCTION
// =====================
function buy(id){

    const confirmBuy = confirm("Proceed to secure payment?");
    if(!confirmBuy) return;

    fetch("/api/pay",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({ product_id: id })
    })
    .then(async res => {

        const data = await res.json();

        console.log("FULL RESPONSE:", data);

        if(!res.ok){
            throw new Error(JSON.stringify(data));
        }

        return data;
    })
    .then(data => {

        if(data.checkout_url){
            window.location.href = data.checkout_url;
        }else{
            alert("No checkout URL:\n" + JSON.stringify(data, null, 2));
        }

    })
    .catch(err => {
        console.error("FRONTEND ERROR:", err);
        alert("ERROR:\n" + err.message);
    });

}
