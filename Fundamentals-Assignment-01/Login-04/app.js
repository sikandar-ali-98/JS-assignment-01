function checkLogin(){
var username = document.getElementById ("username").value;
var password = document.getElementById ("password").value;
if (username === "sikandar ali" && password === "51214"){
console.log ("login successful");
}
else{
    console.log ("incorrect username or password");
}
 }