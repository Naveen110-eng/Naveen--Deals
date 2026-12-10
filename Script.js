
console.log("Naveen Deals Started!");

let selectedCategory = "all";

function applyFilters() {

    let input = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        let name = product.querySelector("h3")
            .textContent.toLowerCase();

        let category = product.dataset.category;

        let matchesSearch = name.includes(input);

        let matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });
}

function searchProducts() {
    applyFilters();
}

function filterCategory(category) {
    selectedCategory = category;
    applyFilters();
}

function viewProduct(productName) {

    alert(
        "Product Details: " + productName +
        "\nWelcome to Naveen Deals!"
    );

}


function buyProduct() {

    const affiliateLink = products[name]?.affiliateLink;

    if (!affiliateLink) {
        alert("Affiliate link not added yet!");
        return;
    }

    window.open(affiliateLink, "_blank");

}
