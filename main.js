const input = document.querySelector('.input');
const btn = document.querySelector('.btn');
const time = document.querySelector('.time');
const gameBox = document.querySelector('.game__box');
// console.log(input, btn, time, gameBox);
console.dir(input);
let score = 0;
let sec = 0;
let interval = 0;

btn.addEventListener('click', function () {      
    if (input.value >=5) {
        score = 0
        gameBox.innerHTML = ""
        sec = input.value;
        time.innerHTML = sec;
        btn.disabled = true;
        interval = setInterval(() => { minusTime() }, 1000);
        createBall()
        
    } else {
        alert('Для страта минимум 5 секунд');        
    }
})

function minusTime() {
    if (sec == 0) {
        clearInterval(interval) 
        gameBox.innerHTML = `<h2>Вы набрали ${score} баллов</h2>`
        btn.disabled = false
    } else {
        time.innerHTML = --sec;        
    }
}

function createBall() {
    const ball = document.createElement("div");
    ball.classList.add("ball");

    
    let size = random(100, 20);
    ball.style.width = size + "px";
    ball.style.height = size + "px";

    
    let r = random(255);
    let g = random(255);
    let b = random(255);
    ball.style.background = `rgb(${r}, ${g}, ${b})`;

    
    const shapes = [
        'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)',
        "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" 
    ];
    let randomShape = shapes[random(shapes.length - 1)];
    ball.style.clipPath = randomShape;

    
    let params = gameBox.getBoundingClientRect();
    ball.style.left = random(params.width - size) + "px";
    ball.style.top = random(params.height - size) + "px";

    gameBox.append(ball);
}


function random(max, min=0) {
    return Math.floor(Math.random() * (max + 1 - min ) + min)
}

gameBox.addEventListener("click", (event)=> {
    event.stopPropagation()
    const ball = event.target
    if (ball.classList.contains("ball")) {
        ball.remove()
        score++
        createBall()
    }
})