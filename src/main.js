const navHam = document.getElementById("btn-hamburger");
const navClose = document.getElementById("btn-close");
const navMenu= document.getElementById("menu-links");

if(navHam){
  navHam.addEventListener('click', ()=>{
    navMenu.classList.add('show-menu')
  })
}

if(navClose){
  navClose.addEventListener('click', ()=>{
    navMenu.classList.remove('show-menu')
  })
}



const navLink = document.querySelectorAll('.nav-links, .nav-contact')

const linkAction = () =>{
   const navMenu = document.getElementById('menu-links')
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))



function whatsapp() {
    let name = document.getElementById("nameContact").value;
    let email = document.getElementById("emailContact").value;
    let message = document.getElementById("msgContact").value;

    let text = `Name: ${name}\n\nEmail: ${email}\n\nMessage: ${message}`;

    let url = `https://wa.me/919037552218?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
}

window.whatsapp = whatsapp;

function sendEmail() {
  window.location.href = "mailto:aswinasus233@gmail.com are you?";
}
window.sendEmail = sendEmail;

function phoneCall() {
  window.location.href = "tel:+919037552218";
}
window.phoneCall = phoneCall;