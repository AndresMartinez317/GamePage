const letterContainer = document.getElementById("letter-container");
const optionsContainer= document.getElementById("options-container");
const  userInputSection = document.getElementById("user-input-section");
const  newGameContainer = document.getElementById("new-game-container");
const  newGameButton = document.getElementById("new-game-button");
const  canvas = document.getElementById("canvas");
const  resulText = document.getElementById("result-text");
let back_btn = document.getElementById("Back")

let options ={
    easy :[
        "Apple",
        "Hello",
        "comic",
        "world",
        "Line",
        "Animal",
        "meat",
        "House",
        "orange",
        "Blue",
        "Card",
        "Paper",
        "Moon"
    ],
    medium : [
        "Placeholder",
        "Messenger",
        "Britain",
        "Stomach",
        "Skeleton",
        "Driver",
        "Bronze",
        "platinum",
        "Jackal",
    ],
    hard:[
        "Xilophone",
        "Xibalba",
        "Plantation",
        "Ventriloquism",
        "Primordial",
        "Euphrates",
        "Waikiki",
        "Buzzsaw",
        "Fizzle",
        "Anubis"
    ]
};
let wincount =0;
let count =0;
let chosenword ="";
const displayoptions = () => {
    optionsContainer.innerHTML += '<h3>Please select an option</h3>'
    let buttoncon = document.createElement("div");
    for (let value in options){
        buttoncon.innerHTML += `<button class="options" onclick= "generateword('${value}')"> ${value} </button>`;
    }
    optionsContainer.appendChild(buttoncon);
};

const blocker = () => {
    let optionButton = document.querySelectorAll(".options")
    let letterButtons = document.querySelectorAll(".letters")

    optionButton.forEach((button) => {
        button.disabled = true;
    });
    letterButtons.forEach((button) => {
        button.disabled = true;
    });
    newGameContainer.classList.remove("hide")
};

const generateword = (optionValue) =>{
    let optionsButtons = document.querySelectorAll(".options")
    optionsButtons.forEach((button) =>{
        if(button.innerText.toLowerCase() === optionValue){
            button.classList.add("active");
        }
        button.disabled = true;
    });
letterContainer.classList.remove("hide");
userInputSection.innerText = "";

let optionArray = options[optionValue];
chosenword = optionArray[Math.floor(Math.random()*optionArray.length)]
chosenword = chosenword.toUpperCase();

let displayitem = chosenword.replace(/./g, '<span class="dashes">_</span>')
userInputSection.innerHTML = displayitem;
}
const initializer = () => {
    wincount = 0;
    count =0;
    userInputSection.innerHTML = "";
    optionsContainer.innerHTML = "";
    letterContainer.classList.add("hide")
    newGameContainer.classList.add("hide")
    letterContainer.innerHTML = "";

    for (let i =65; i < 91; i++){
        let button = document.createElement("button");
        button.classList.add("letters")
        button.innerText = String.fromCharCode(i);

        button.addEventListener("click", () => {
            let charArray = chosenword.split("");
            let dashes = document.getElementsByClassName("dashes");
            if(charArray.includes(button.innerText)){
                charArray.forEach((char,index) =>{
                    if(char === button.innerText){
                        dashes[index].innerText = char;
                        wincount += 1;
                        if(wincount == charArray.length){
                            resulText.innerHTML = `<h2 class="win-msg"> You win</h2>`
                            blocker();
                        }
                    }
                });
            } else{
                count +=1;
                drawMan(count);
                if(count == 6){
                     resulText.innerHTML = `<h2 class="lose-msg"> You lose</h2><P> the word was <span> ${chosenword}<span>`
                     blocker();
                }
            }
            button.disabled = true
        });
        letterContainer.append(button);
    }
    displayoptions();

    let { initialDrawing } = canvasCreator();
    initialDrawing();
};

const canvasCreator = () =>{
    let context = canvas.getContext("2d");
    context.beginPath();
    context.strokeStyle = "#000";
    context.linewidth = 2; 

    const drawLine = (fromX, fromY, toX, toY) =>{
        context.moveTo(fromX,fromY);
        context.lineTo(toX, toY)
        context.stroke();
    };
    const head = () =>{
        context.beginPath();
        context.arc(70,30,10,0, Math.PI *2, true)
        context.stroke();
    };
    const body = () =>{
        drawLine(70,40,70,80)
    };
    const Leftarm = () =>{
        drawLine(70,50,50,70)
    };
    const rigtharm = () =>{
        drawLine(70,50,90,70)
    };
    const leftleg = () =>{
        drawLine(70,80,50,110)
    };
    const rigthleg = () =>{
        drawLine(70,80,90,110)
    };
    const initialDrawing = () =>{
        context.clearRect(0,0, context.canvas.width, context.canvas.height);
        drawLine(10,130,130,130)
        drawLine(10,10,10,130)
        drawLine(10,10,70,10);
        drawLine(70,10,70,20);
    };
    return { initialDrawing, head, body , Leftarm, rigtharm, leftleg, rigthleg}
} 

const drawMan = (count) =>{
    let { head, body , Leftarm, rigtharm, leftleg, rigthleg } = canvasCreator();
    switch(count){
        case 1:
            head()
            break;
        case 2:
            body()
            break;
        case 3:
            Leftarm()
            break;
        case 4:
            leftleg()
            break;
        case 5:
            rigtharm()
            break;
        case 6:
            rigthleg()
            break;
        default:
            break;
    }
};
back_btn.addEventListener('click', function(){
    window.location.href = "index.html"
})
newGameButton.addEventListener("click", initializer)
window.onload = initializer;
