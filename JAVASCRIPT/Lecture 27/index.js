
// const student = {
//     name: 'Dev',
//     roll: 5614,
//     class: 'CSE14',
//     male: true,   
// }


// function totalSum( hin, eng, mat) {
//     let sum = hin+eng+mat;
//     console.log("Total = ",sum);   
// }

// let num = 56.14;
// console.log(num.toFixed(1));
// console.log(num.toPrecision(4));


// let str = "Devil";
// console.log(str.replace("il"," Singh"));
// console.log(str.split("i"));


// console.log(Math.floor(Math.random()*10));



// let arr = [10,20,30,45,55,56];
// let [first,sec,third,fourth,fifth] = arr;
// console.log(sec);


// const obj = {
//     name: "Dev",
//     id: 12345,
//     pass: "****",
//     roll: 5614,
//     male: true
// };


// const arr1 =[

//     {
//     name: "Dev",
//     id: 12345,
//     pass: "****",
//     roll: 5614,
//     male: true
// },

// {
//     name: "Dev",
//     id: 12345,
//     pass: "****",
//     roll: 5614,
//     male: true
// },

// {
//     name: "Dev",
//     id: 12345,
//     pass: "****",
//     roll: 5614,
//     male: true
// },

// ]




// let str = "delete this";
// console.log(`${str} now`);


// let str1 = `hey
// this
// is
// dev`;
// console.log(str1);


// const obj = {
//     name: "devil",
//     id: 5614,
//     course: "B.tech",
//     brance: "CSE",
//     hosteller: false,
// };

// const {name, id, course, branch, hosteller} = obj;
// console.log(id);


// let arr3 = [1,2,3,4,5,6,7];
// let [first,second,third,fourth,...restRemaining] = arr3;
// console.log(restRemaining);




// function sum(a,...num){
//     let Total = a + num[0] + num[1];
//     console.log(num);
    
//     console.log(Total);
    
// }

// sum(4,5,6);




// let arr4 = [3,5,7,9,12];
// arr4.forEach(function(val){
//     val += 5;
//     console.log(val);

// })




let arr5 = [1,2,3,4,5];
// const newArr = arr5.map((val) => {
    //     val *= 5;
    //     console.log(val)
// });

// console.log(newArr);




// const newArr = arr5.filter((val) => {
//     if(val <= 3){
//         return val;
//     }
// })

// console.log(newArr)


// const newArr = arr5.reduce((acc, cur) => acc += cur, 0);
// console.log(newArr);


// let arr6 = [
//     {name:"rinku", course:"btech", branch:"cse"},
//     {name:"pinku", course:"btech", branch:"mech"},
//     {name:"akshat", course:"btech", branch:"civ"},
//     {name:"manu", course:"btech", branch:"cse"},
//     {name:"kamal", course:"btech", branch:"ds"},
// ];

// const newArr = arr6.filter((val) => val.branch === 'cse').map((val) => val.name);
// console.log(newArr);


// const fun1 = () => {
//     return "this is arrow function";
// }
// console.log(fun1());

const fun2 = function (){
    return "this is function expression";
}

console.log(fun2());

