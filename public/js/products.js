async function getProducts() {
    let params = window.location.search
    console.log(params)
    const response = await fetch(`http://192.168.0.33:3000/api/products${params}`)
    if (!response.ok) {
        throw new Error("Error - failed to retrieve products.")
    }
    const products = await response.json()
    return products
}

async function getCategories() {
    const response = await fetch('http://192.168.0.33:3000/api/products/categories')

    if (!response.ok) {
        throw new Error("Error - failed to retrieve categories.")
    }
    const categories = await response.json()
    return categories
}

function displayProducts(products) {
    let productsGrid = document.getElementById("productsGrid")

    let html = ''

    products.forEach(product => {
        let container = 
        `
        <div class="col-xl-2 col-md-4 col-6">
            <a class="gridProductContainer d-flex flex-column p-3 my-1" href='/Products/${product.product_id}'>
                <h4>${product.product_name}</h4>
                <h6>${product.product_category}</h6>
                <div class="d-flex flex-row justify-content-around">
                <p>${product.product_quantity}</p>
                <p>${product.product_price}</p>
                </div>
            </a>
        </div>
        `
        html += container
        
    })

    productsGrid.innerHTML = html
    
}


async function init() {
    let categorySelect = document.getElementById("category")
    // let filterForm = document.getElementById("filterForm")
    // filterForm.addEventListener("submit", refreshProducts)
    // categorySelect.addEventListener("change", (e) => document.filterSearchForm.submit(e.preventDefault()))

    const categories = await getCategories()
    let html = ``
    categories.forEach(category => {
        html += `<option id="${category.product_category}" name="${category.product_category}">${category.product_category}</option>`
    })
    categorySelect.innerHTML += html



    try {
        const products = await getProducts()
        try {
            displayProducts(products)    
        }
        catch (error) {
            console.log("Error:\n", error)
            document.getElementById("productsGrid").innerText = "Sorry, we can't display any products at the moment!"
        }
    }

    catch (error) {
        console.log("Error:\n", error)
        document.getElementById("productsGrid").innerText = "Sorry, we can't retrieve any products at the moment!"
    }
}

init()