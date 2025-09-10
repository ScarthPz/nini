const loginform = document.getElementById("loginform")

loginform.addEventListener("submit", (event)=>{
    event.preventDefault()


    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    console.log(email)
    console.log(password)

    if(email==="admin@gmail.com" && password==="123456789012"){
        const payload = {
            email,
            rol: "admin",
            exp: Date.now() + (60000*15)
        }
    }

    const token = btoa(JSON.stringify(payload) )
    localStorage.setItem("token",token)

})