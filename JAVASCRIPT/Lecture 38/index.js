



// const mainDiv = document.getElementById("mainDiv");
// const box = document.getElementById("div1");


// default : false -> Bubbling
// true -> Capturing

// box.addEventListener('click', () => {
//     console.log("box");

// },true)

// mainDiv.addEventListener('click', () => {
//     console.log("main div");
    
// },true)




const box1 = document.querySelector(".box1")
const box2 = document.querySelector(".box2")
const items = document.getElementsByClassName("item")

for(let item of items){
    item.addEventListener('dragstart', (e) =>{
        let data = e.target;
        box2.addEventListener('dragover', (e)=>{
            e.preventDefault();
            e.stopPropagation();
        })

        box2.addEventListener("drop", ()=>{
            box2.append(data);
            data = '';
        })

        box1.addEventListener('dragover', (e)=>{
            e.preventDefault();
            e.stopPropagation();
        })

        box1.addEventListener("drop", ()=>{
            box1.append(data);
            data = '';
        })
    })
}