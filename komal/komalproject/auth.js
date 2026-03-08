document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user==="admin" && pass==="1234"){

window.location="dashboard.html";

}
else{

document.getElementById("loginMsg").innerText="Invalid Login";

}

});