let accountForm = document.getElementById("accountForm")
accountForm.addEventListener('submit', async (e) => {
    const formData = Object.fromEntries(new FormData(accountForm))
    console.log(formData)
    e.preventDefault()
    const res = await fetch(`${window.location.pathname}`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(formData)
    })
    console.log(res)
    
    let banner = document.getElementById("errorBanner")
    if (!res.ok) {
        console.log(res)
        const error = await res.json()
        console.log(error.error)
        banner.textContent = error.error
        
        banner.style.visibility = "visible"
    }
    else {
        banner.hidden = true
        window.location.href = '/Account'
    }
})