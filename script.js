const button =
document.getElementById(
"theme-toggle"
);
if(button){

if(
localStorage.getItem(
"theme"
)==="dark"
){
document.body.classList.add(
"dark-theme"
);
button.innerHTML="☀️";
}
button.addEventListener(
"click",

()=>{
document.body.classList.toggle(
"dark-theme"
);

if(
document.body.classList.contains(
"dark-theme"
)
){
localStorage.setItem(
"theme",
"dark"
);
button.innerHTML="☀️";
}else{
localStorage.setItem(
"theme",
"light"
);
button.innerHTML="🌙";
}
}
);
}