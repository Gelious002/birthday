const ageInput = document.getElementById("age");
const continueBtn = document.getElementById("continueBtn");
const error = document.getElementById("error");

const intro = document.getElementById("intro");
const loading = document.getElementById("loading");
const main = document.getElementById("main");
const finalScreen = document.getElementById("finalScreen");

const consoleText = document.getElementById("consoleText");
const bar = document.getElementById("bar");
const typing = document.getElementById("typing");

const music = document.getElementById("music");
const finalBtn = document.getElementById("finalBtn");

const lines = [
"Initializing Birthday System...",
"",
"Scanning identity...",
"",
"Identity Found",
"Name: Adelia",
"Age: 14",
"",
"Access Granted ✔",
"",
"Decrypting Birthday Message...",
"",
"Preparing Surprise...",
"",
"Loading Memories...",
"",
"Completed ✔"
];

const message = `Happy 14th Birthday, Adelia ❤️

Today is not just another day.

Today the world became a little brighter because it celebrates you.

I hope your smile never fades,
your dreams never disappear,
and your heart is always filled with happiness.

Remember...

You are stronger than you think.

Braver than you believe.

Smarter than you know.

Never stop believing in yourself.

Keep smiling.

Keep dreaming.

Keep being the wonderful person you are.

May this new year of your life bring you unforgettable memories, amazing adventures, true friends, and endless happiness.

Happy Birthday, Adelia.

Have the most beautiful 14th birthday ever.

❤️`;

continueBtn.addEventListener("click", () => {

    if(ageInput.value !== "14"){
        error.textContent = "Only the birthday girl can continue ❤️";
        return;
    }

    intro.style.display = "none";
    loading.style.display = "flex";

    if(music){
        music.play().catch(()=>{});
    }

    loadingAnimation();

});

function loadingAnimation(){

    let progress = 0;
    let line = 0;

    const timer = setInterval(()=>{

        progress++;

        bar.style.width = progress + "%";

        if(progress % 14 === 0 && line < lines.length){

            consoleText.innerHTML += lines[line] + "\n";

            consoleText.scrollTop = consoleText.scrollHeight;

            line++;

        }

        if(progress >= 100){

            clearInterval(timer);

            setTimeout(showMain,1000);

        }

    },40);

}

function showMain(){

    loading.style.display = "none";

    main.style.display = "block";

    typeWriter();

}

let i = 0;

function typeWriter(){

    if(i < message.length){

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter,30);

    }

}

for(let i=0;i<70;i++){

    const particle=document.createElement("div");

    particle.className="particle";

    particle.style.left=Math.random()*100+"%";

    particle.style.top=Math.random()*100+"%";

    particle.style.animationDuration=(8+Math.random()*8)+"s";

    particle.style.animationDelay=Math.random()*5+"s";

    document.getElementById("particles").appendChild(particle);

}

finalBtn.addEventListener("click",()=>{

    main.style.display="none";

    finalScreen.style.display="flex";

    startConfetti();

});

function startConfetti(){

    const canvas=document.getElementById("confetti");

    const ctx=canvas.getContext("2d");

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

    const pieces=[];

    for(let i=0;i<180;i++){

        pieces.push({

            x:Math.random()*canvas.width,

            y:Math.random()*canvas.height-canvas.height,

            r:Math.random()*6+3,

            d:Math.random()*180,

            color:`hsl(${Math.random()*360},100%,60%)`

        });

    }

    function draw(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        pieces.forEach(p=>{

            ctx.beginPath();

            ctx.fillStyle=p.color;

            ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

            ctx.fill();

            p.y+=3;

            if(p.y>canvas.height){

                p.y=-20;

            }

        });

        requestAnimationFrame(draw);

    }

    draw();

}