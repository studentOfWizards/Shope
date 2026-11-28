let input = document.getElementById("productId")
let productIdForm = document.getElementById('productIdForm')

productIdForm.addEventListener("submit", async (e) => {
    e.preventDefault()
    const res = await fetch(`${window.location.origin}/api/products/${input.value}`)
    console.log("RESPONSE:", res)
    if (!res.ok) {
        console.log("FAIL")
    }
    else {
        const productData = (await res.json())[0]
        console.log(productData)
        document.getElementById("productName").value = productData.product_name
        document.getElementById("productDescription").value = productData.product_description
        document.getElementById("productCategory").value = productData.product_category
        document.getElementById("productPrice").value = productData.product_price
        document.getElementById("productStock").value = productData.product_stock
    }
})