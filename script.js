// =============================
// หัวใจลอย
// =============================

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

const emoji=[
"💖",
"💕",
"❤️",
"💗",
"🌸"
];

heart.innerHTML=emoji[Math.floor(Math.random()*emoji.length)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*28)+"px";

heart.style.animationDuration=(4+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},9000);

}

setInterval(createHeart,250);


// =============================
// ดาวระยิบระยับ
// =============================

function createSparkle(){

const star=document.createElement("div");

star.className="sparkle";

star.innerHTML="✨";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.fontSize=(10+Math.random()*18)+"px";

star.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(star);

setTimeout(()=>{
star.remove();
},5000);

}

setInterval(createSparkle,500);


// =============================
// เปลี่ยนหน้า
// =============================

function go(page){

window.location.href=page;

}


// =============================
// ข้อความพิมพ์ทีละตัว
// =============================

function typeWriter(id,text,speed=50){

let i=0;

const box=document.getElementById(id);

box.innerHTML="";

function typing(){

if(i<text.length){

box.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,speed);

}

}

typing();

}