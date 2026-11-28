let form = document.getElementById('productForm')

form.addEventListener('submit', async (e) => {
    const formData = Object.fromEntries(new FormData(form))
    e.preventDefault()
    console.log("FORMDATA:", formData)
    
    
    let url = `${window.location.origin}/api/products`
    console.log(url, form.method)
    console.log(form.dataset.method)
    let options = {
        method: form.dataset.method,
        headers: {'Content-Type': 'application/json'},
    }
    
    if (form.dataset.method == "POST" || form.dataset.method == "PUT") {
        options.body = JSON.stringify(formData)
    }

    if (formData.productId) {
        url += `/${formData.productId}`
    }
    try {
        if (document.getElementById('productId').value) {
        url += `/${document.getElementById('productId').value}`
    }
    }
    catch {}

    const res = await fetch(url, options)



    console.log(res)
    
    let banner = document.getElementById("errorBanner")
    if (!res.ok) {
        const error = await res.json()
        console.log(error.error)
        banner.textContent = error.error
        banner.style.visibility = "visible"
    }
    else {
        
    }
})
