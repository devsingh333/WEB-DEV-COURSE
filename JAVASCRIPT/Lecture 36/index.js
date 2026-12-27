

// const heading = document.getElementById('one');
// heading.innerText = 'heyyy';
// console.log(heading.innerText);



// const heading = document.getElementsByClassName('hey');
// console.log(heading[1].innerText);


/** @type {HTMLElement} */
// const heading = document.querySelector(".hey");
// heading.style.color = "red";
// console.log(heading);

// heading.setAttribute("class", "heyyy");
// heading.setAttribute("style", "background-color : red");


// heading.removeAttribute("id");



const newTag = document.createElement("p");
newTag.setAttribute("id", "para");
newTag.innerText = "paragraph tag";
document.body.append(newTag);

console.log(newTag)



let data = ['Monitor', 'TV', 'Mouse', 'Ketboard'];

for(let i = 0; i < data.length; i++){
    const elec = document.createElement('li');
    elec.innerText = data[i];
    elec.style.backgroundColor = "pink";
    elec.style.margin = "2px";
    const parent = document.querySelector("ul");
    parent.appendChild(elec);
}
