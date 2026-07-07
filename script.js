    function nextScreen(num) {
        const current = document.querySelector(".screen.active");
        if (current) current.classList.remove("active");
        document.getElementById("screen" + num).classList.add("active");
    }

    function nextScreen(num) {

    const current = document.querySelector(".screen.active");
    const next = document.getElementById("screen" + num);
    if(current){

        current.style.animation = "fadeOut .5s ease";

        setTimeout(()=>{

            current.classList.remove("active");
            current.style.animation = "";

            next.classList.add("active");

        },500);

    }else{

        next.classList.add("active");

    }


    // Crear corazones al cambiar de pantalla
    crearCorazones();


    // Efecto especial al llegar a la carta
    if(num === 5){

        setTimeout(()=>{

            crearExplosionAmor();

        },800);

    }

}



/* ================================= */
/* CORAZONES TEMPORALES */
/* ================================= */

function crearCorazones(){

    for(let i = 0; i < 8; i++){

        const heart = document.createElement("div");

        heart.innerHTML = ["❤️","💕","💖","🤍"][Math.floor(Math.random()*4)];

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.bottom="-20px";
        heart.style.fontSize=(15+Math.random()*25)+"px";
        heart.style.pointerEvents="none";
        heart.style.animation="subir 3s linear forwards";
        heart.style.zIndex="10";


        document.body.appendChild(heart);


        setTimeout(()=>{

            heart.remove();

        },3000);

    }

}



/* ================================= */
/* EXPLOSIÓN FINAL */
/* ================================= */

function crearExplosionAmor(){

    for(let i=0;i<25;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.left="50%";
        heart.style.top="50%";
        heart.style.fontSize="25px";
        heart.style.pointerEvents="none";
        heart.style.zIndex="20";


        const x=(Math.random()-0.5)*500;
        const y=(Math.random()-0.5)*500;


        heart.animate([

            {
                transform:"translate(0,0)",
                opacity:1
            },

            {
                transform:`translate(${x}px,${y}px)`,
                opacity:0
            }

        ],{

            duration:1500,
            easing:"ease-out"

        });


        document.body.appendChild(heart);


        setTimeout(()=>{

            heart.remove();

        },1500);

    }

}



/* ================================= */
/* ANIMACIÓN DE SALIDA */
/* ================================= */

const style=document.createElement("style");

style.innerHTML=`

@keyframes fadeOut{

from{

opacity:1;
transform:scale(1);

}

to{

opacity:0;
transform:scale(.95);

}

}

`;

document.head.appendChild(style);