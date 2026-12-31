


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
    
    const upperCase = document.getElementById("capLet")
    const lowerCase = document.getElementById("smaLet")
    const number = document.getElementById("number")
    const symbol = document.getElementById("symbol")

    let finalStr = ''

    if(upperCase.checked) finalStr += capitalLetter
    if(lowerCase.checked) finalStr += smallLetter
    if(number.checked) finalStr += numberStr
    if(symbol.checked) finalStr += symbolStr
    if(finalStr === ''){
        alert("Please select atleast one option")
        return
    }


    let finalPass = ''

    for(let i = 0; i < range.value; i++){
        let rndNum = Math.floor(Math.random() * finalStr.length)
        finalPass += finalStr.charAt(rndNum)
    }


    const copy = document.getElementById("copy")

    copy.addEventListener('click', ()=>{
        navigator.clipboard.writeText(newPass.innerText)
    })


    newPass.innerText = finalPass
})