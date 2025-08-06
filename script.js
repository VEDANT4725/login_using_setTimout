let conn=document.getElementById("message")
let form= document.getElementById("loginform")

let correctname="vednan"
let correctusername="4725"

form.addEventListener("submit",function(e){
   e.preventDefault();

   const username=document.getElementById("username").value
   const pswrd=document.getElementById("pass").value

   conn.style.color="black"
   conn.textContent="⏳ Verifying credentials..."

   setTimeout(() => {
    if(username == correctname && pswrd ==correctusername){
         conn.style.color = "green";
      conn.textContent = "✅ Login successful! Redirecting...";
   

    setTimeout(()=>{
         window.location.href = "https://example.com/dashboard";
    },2000)

     }else{
         conn.style.color = "red";
      conn.textContent = "❌ Login unsuccessful! Sorry...";
     }
   }, 2000);


})

