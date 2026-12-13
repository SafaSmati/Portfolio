// ================= NAVBAR + BURGER =================
const navbar = document.getElementById("navbar"),
      burger = document.querySelector(".burger"),
      navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY>50));
burger?.addEventListener("click", () => navLinks.classList.toggle("active"));
document.querySelectorAll(".nav-links li a").forEach(a => a.addEventListener("click", ()=>navLinks.classList.remove("active")));


// ================= FORMULAIRE =================
const n=document.getElementById("name"),
e=document.getElementById("email"),
      s=document.getElementById("subject"),
      m=document.getElementById("message");

function sendEmail(ev){
    ev.preventDefault();
    if(!n.value||!e.value||!s.value||!m.value){alert("Remplir tous les champs"); return;}
    const sub={portfolio:"Demande d'ajout de portfolio",question:"Question générale",autre:"Autre demande"};
    window.location.href = `mailto:safa.smati@esen.tn?subject=${encodeURIComponent(sub[s.value])}&body=${encodeURIComponent(`Nom : ${n.value}\nEmail : ${e.value}\n\nMessage :\n${m.value}`)}`;
}
document.addEventListener("error",ev=>{ev.target.tagName==="IMG"&&(ev.target.src="images/avatar-default.png")},true);

// ================= SCROLL DOUX =================
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",ev=>{
    ev.preventDefault();
    const t=document.querySelector(a.getAttribute("href"));
    t && window.scrollTo({top:t.offsetTop-80,behavior:"smooth"});
}));