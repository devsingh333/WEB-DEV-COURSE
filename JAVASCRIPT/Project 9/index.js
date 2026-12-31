


const range = document.querySelector('#range');
const rangeVal = document.querySelector('#rangeVal');
rangeVal.innerText = range.value

range.addEventListener('input', (e)=>{
    rangeVal.innerText = e.target.value
})


const btn = document.getElementById("genPass")
const newPass = document.getElementById("newPass")

btn.addEventListener('click', ()=>{

    let capitalLetter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let smallLetter = 'abcdefghijklmnopqrstuvwxyz'
    let numberStr = '0123456789'
    let symbolStr = '!@#$%^&*?+=_-/'
    let finalStr = capitalLetter + smallLetter + numberStr + symbolStr
    let finalPass = ''

    for(let i = 0; i < range.value; i++){
        let rndNum = Math.floor(Math.random() * finalStr.length)
        finalPass += finalStr[rndNum]
    }



    newPass.innerText = finalPass
})