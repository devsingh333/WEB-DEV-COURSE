

// const btn = document.getElementById("btn");
// btn.onclick = () =>{
//     console.log("hello from js")
// }


const btn = document.querySelector("#btn");

function random(number) {
  return Math.floor(Math.random() * (number + 1));
}

const newTag = document.createElement('p');
document.body.appendChild(newTag);

btn.addEventListener('input', (e) => {
    e.preventDefault();
    const currentVal = Number(e.target.value); 
    const rndCol = `rgb(${random(currentVal)}, ${random(currentVal)}, ${random(currentVal)})`
    document.body.style.backgroundColor = rndCol;
    newTag.innerText = currentVal;
})