

const ticTac = document.querySelector(".ticTac")
const boxes = document.querySelectorAll(".box")
const h1 = document.querySelector("h1")

let currentPlr = "X"

let winningCond = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];


function startGame(e){
    if(e.target.className !== "ticTac"){
        if(e.target.innerText === ""){
            e.target.textContent = currentPlr
            winner();
            if(currentPlr === "X") currentPlr = "O"
            else currentPlr = "X"
        }
    }
}


ticTac.addEventListener('click', startGame)



function winner() {
    winningCond.forEach((item)=>{
        let index0 = item[0]
        let index1 = item[1]
        let index2 = item[2]

        let val0 = boxes[index0].innerText
        let val1 = boxes[index1].innerText
        let val2 = boxes[index2].innerText

        if(val0 === 'O' || val0 === 'X'){
            if(val0 === val1 && val1 === val2){
                h1.innerText = `Winner is ${val0}`
                ticTac.removeEventListener('click', startGame)
            }   
        }
    })
}