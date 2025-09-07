// https://bootstrapmade.com/bootstrap-portfolio-templates/
/*==================================== Question No 1 =========================================
api
======================================= Answer =====================================*/
// function api(){const apiUrl = 'https://dummyjson.com/users';
//   fetch(apiUrl)
//   .then((sucees)=>{return sucees.json()})
//   .then((realData)=>{console.log(realData);
//     show(realData.users)
//   })
//   .catch((err)=>{console.log(err)})
// }
// api()
// function show(api){let ul = document.getElementById('ul');
//   ul.innerHTML = api.map((item)=>{return `
//     <li>${item.id}: ${item.firstName}: ${item.lastName}</li>`}).join('')
// }
// show()



/*==================================== Question No 2 =========================================
api
======================================= Answer =====================================*/
// function api()
// {const apiUrl = "https://dummyjson.com/carts";
//   fetch(apiUrl)
//   .then((succees)=>{return succees.json()})
//   .then((actualdata)=>{console.log(actualdata)
//     show(actualdata.carts)
//   })
//  .catch((err)=>{console.log(err);
  
//  })
// }
// api()
// function show(api){let result = document.getElementById('ul');
//   result.innerHTML = api.map((item)=>{return `
//     <li>${item.id} : ${item.total}</li>`}).join('')
// }

/*==================================== Question No 3 =========================================
api
======================================= Answer =====================================*/
// function api(){
//   const apiUrl = "https://dummyjson.com/products";
//   fetch(apiUrl)
//   .then((success)=>{return success.json()})
//   .then((realdata)=>{console.log(realdata);
//     show(realdata.products)
//   })

//   .catch((err)=>{console.log(err)})
// }
// api()
// function show(api){
//   let result = document.getElementById('ul');
//   result.innerHTML = api.map((item)=>{return `
//     <li>${item.id} : ${item.title}</li>`}).join('');
// }


/*==================================== Question No 4 =========================================
async await
======================================= Answer =====================================*/
  

// const showApi = async ()=>{const apiUrl = "https://dummyjson.com/users";
//   try{let response = await fetch(apiUrl);
//     let realData = await  response.json();
//     console.log(realData);
//     show(realData.users)
//   }
//   catch(err){console.log(err);
//     result.innerHTML = `Failed to load users`
//   }
// }
// showApi()

// function show(showApi){
//   let result = document.getElementById('ul');
//   result.innerHTML = showApi.map((item)=>{return `
//     <li>${item.firstName} : ${item.lastName}</li>`}).join('');
// }

/*==================================== Question No 5 =========================================
eval()
======================================= Answer =====================================*/
// let str = "3+1";
// let ans = eval(str);
// console.log(ans)





/*==================================== Question No 6 =========================================
Create a Book class with properties: title, author, and isAvailable.

======================================= Answer =====================================*/
// class Book {
// constructor(title,Author,isAvailable){this.title = title;
//   this.Author = Author;
//   this.isAvailable = isAvailable;
  
// }
// show(){return `The title of book is ${this.title}, the author of book is ${this.Author} and 
// the status of book is ${this.isAvailable}`}
// }

// const newBook =  new Book('Islam','Iqbal',true);
// console.log(newBook);
// console.log(newBook.show())

// class inheritBook extends Book {
//   constructor(title,Author,isAvailable,price){
//     super(title,Author,isAvailable);
//     this.price = price
//   }
//   work(){return `The title of book is ${this.title}, the author of book is ${this.Author} and 
// the status of book is ${this.isAvailable} and the price of book is ${this.price}`}
// }

// const result = new inheritBook('politics','imrankhan',false,2000);
// console.log(result.work())



/*==================================== Question No 7 =========================================
polymorphism
======================================= Answer =====================================*/
// class Animals {
//   work(){return `Animals are grazzing`}
// }
// const result = new Animals();
// console.log(result.work())
// // birds 
// class Birds extends Animals {
//   work(){return `Birds are flying`}
// }
// let birds = new Birds();
// console.log(birds.work())
// // fish 
// class fish extends Birds{
//   work(){return `Fish are swimming`}
// }
// const fishResult = new fish();
// console.log(fishResult.work())

/*==================================== Question No 8 =========================================
Encapsulation and Abstraction in oop
======================================= Answer =====================================*/
// class BankAccount {
//   #balance = 100;
//   // deposit 
//   deosit(amount){return this.#balance = this.#balance + amount; }
//   // withdraw 
//   withdraw(amount){if(this.#balance > amount){return this.#balance = this.#balance - amount;}
// else{console.log('insufficient balance')}}

//   result2(){ return this.#balance;}

// }
// const result = new BankAccount();
// console.log(result);
// result.deosit(200);
// result.withdraw(1000);
// let finalResult = result.result2();
// console.log(finalResult)




/*==================================== Question No 9 =========================================
ake an array of numbers and return a new array with each number squared.

const numbers = [2, 4, 6, 8];


👉 Expected output: [4, 16, 36, 64]
======================================= Answer =====================================*/
// const numbers = [2, 4, 6, 8];
// const newNumbers = numbers.map((item)=>{return item*item+"h";});
// console.log(newNumbers)

/*==================================== Question No 10 =========================================
const numbers = [3, 8, 15, 20, 25, 30]; return only even numbers
======================================= Answer =====================================*/
// const numbers = [2, 81, 15, 20, 25, 301];
// const evenNumbers = numbers.find((item)=>{return item % 2 == 0});
// console.log(evenNumbers)


/*==================================== Question No 11 =========================================
forEach( )
======================================= Answer =====================================*/
//  const fruits = ['apple','mango','orange','mango','grapes','banana','mango'];
//  fruits.forEach((item,index)=>{console.log(item,index)});

/*==================================== Question No 12 =========================================
forEach()
======================================= Answer =====================================*/
// let fruits = ['apple','banana','mango'];
// let result = document.getElementById('ul')
// fruits.forEach((item,index)=>{result.innerHTML += `<li>${item} : ${index}</li>`})
/*==================================== Question No 13 =========================================
some( )
======================================= Answer =====================================*/
// let fruits = ['mangou','apple','banaaa'];
// let check = fruits.some((item)=>{return item == 'mango'});
// console.log(check)

// let boys = ['ali','nbeel','hamid'];
// let check1 = boys.includes('nbeel');
// console.log(check1)


/*==================================== Question No 14 =========================================
findIndex()
======================================= Answer =====================================*/
// async function api(){try{const apiUrl = "https://dummyjson.com/users";
//   const getApi = await fetch(apiUrl);
//   const realData = await getApi.json();
//   console.log(realData);
//   show(realData.users);
//   const deletion = realData.users.findIndex((item) => item.id == 30);
//     console.log(deletion);
//     if (deletion !== -1) {
//       realData.users.splice(deletion, 1);
//     }

//     console.log("After Deletion:", realData.users);

//     // show updated data
//     show(realData.users);
// }
// catch(error){console.log(error)}
// }
// api()
// // show 
// function show(api){let result = document.getElementById('ul');
//   result.innerHTML = api.map((item)=>{return `
//     <li>${item.id} : ${item.firstName}</li>`}).join("");
// }



/*==================================== Question No 15 =========================================
.split()
======================================= Answer =====================================*/
// let str = 'i am learning js';
// console.log(str);
// let arr =str.split(" ");
// console.log(arr)
// let string = arr.join(" ");
// console.log(string)

/*==================================== Question No 16 =========================================
.at()
======================================= Answer =====================================*/
// let number = [4,2,1];
// console.log(number.at(-1))
// let str = 'Hello';
// console.log(str.at(20))

/*==================================== Question No 17 =========================================
.startWith()
======================================= Answer =====================================*/
// let str = '231';
// let check = str.startsWith('2');
// console.log(check)

/*==================================== Question No 18 =========================================
try and catch
======================================= Answer =====================================*/
// try{console.log(a)}
// catch(error){console.log(error.message)}
// console.log(3+3)

// let num = prompt('Enter number');
// try{if(num >10){throw 'number must be less than 10'}
// console.log(num)}
// catch(err){console.log(err)}
// console.log(3+9)

// try{console.log(b)}
// catch(err){console.log(err.name)}


/*==================================== Question No 19 =========================================
url generator
======================================= Answer =====================================*/
// function openWebsite(){let getInput = document.getElementById('userinput').value.trim();
//     document.getElementById('userinput').value = "";
//     document.getElementById('userinput').focus();
//     if(getInput !== ''){let fullUrl = "https://www." + getInput + ".com";
//         window.open(fullUrl,"_blank");
//     }
//     else{alert('plz enter website name')}
// }

// function openWebsite(){let getInput = document.getElementById('userinput').value;
// pen(fullUrl,"_blank")
//   }  document.getElementById('userinput').value = '';
//   document.getElementById('userinput').focus();
//   if(getInput !== ''){let fullUrl = "https://www." + getInput + ".com";
//     window.o
//   else{alert('plz enter website name')}
// }

// window.open("https://www.google.com", "_blank");
// location.href = "https://www.google.com";
/*==================================== Question No 20  =========================================
regular expression test() and match()
======================================= Answer =====================================*/
// let str = 'gdh7ui';
// let check = /\d/.test(str);
// console.log(check)
// let draw =str.match(/\d/g);
// console.log(draw);
// let string = '8Az83yuT';
// let gain = string.match(/[a-z]/gi);
// console.log(gain).



/*==================================== Question No 21 =========================================
call back function
======================================= Answer =====================================*/



// function main(a, b) {
//   let ans = a + b;
//   console.log(ans);
// }

// function second(cb) {
//   let a = 4;
//   let b = 5;
//   cb(a, b); // pass a and b to the callback
// }

// second(main)




/*==================================== Question No 22 =========================================
Calculator with Callback

Create a function calculate(a, b, callback) that takes two numbers and a callback function.

The callback should define the operation (addition, subtraction, multiplication, etc.).
======================================= Answer =====================================*/
// function main(a,b){let  addition = a + b;
//   console.log(addition);
  
// }
// function process(main,a,b)
// { 
//   main(a,b)
// }
// process(main.addition(3,9))



/*==================================== Question No 23 =========================================
module
======================================= Answer =====================================*/
// import {fruits,obj} from "./data.js" ;
// console.log(fruits);
// console.log(obj)
// import {ok,greeting} from "./data.js";
// console.log(ok());
// console.log(greeting())



/*==================================== Question No 24 =========================================
spread operator
======================================= Answer =====================================*/
// let a = ['mango','apple'];
// let b = ['grapes','orange'];
// let d = ['carrot']
// // let c = a.concat(b,d);
// let c = [...a,...b,'guava',...d,'raddish'];
// console.log(c);
// let copy = [...c];
// console.log(copy)
// objects 
// let obj1 = {name : 'aziz',
//   age : 30
// }
// let obj2 = {rollNumber : 23,
//   course : 'web'
// }
// let obj = {...obj1,...obj2};
// console.log(obj);
// let copyObj = {...obj,center:'city'};
// console.log(copyObj);

// merge two object having same 
// const studentOne = {name :'Aziz',
//   course :'web development'
// }
// const studentTwo = {name : 'klsoom',
//   course : 'graphic designing'
// }
// // let combine = {name : [studentOne.name,studentTwo.name],
// //   course : [studentOne.course,studentTwo.course]
// // };
// let combine = {name : [studentOne.name,studentTwo.name],
//   course : [studentOne.course,studentTwo.course]
// }
// console.log(combine)

/*==================================== Question No 25 =========================================
shallow copy
======================================= Answer =====================================*/
// let obj = {name :"Aziz",
//   details : {city: "mianwali",
//     tehsil : 'essa Khel'
//   }
// }
// console.log(obj)
// // let copyObj = {...obj};
// //  let copyObj = Object.assign({},obj)
// // copyObj.name = 'Hamid';
// // copyObj.details.city = 'Khushab'
// // console.log(copyObj)
// // deep copy 
// let deepCopy = structuredClone(obj)
// // let deepCopy = JSON.parse(JSON.stringify(obj));
// deepCopy.details.tehsil = 'kohat';
// console.log(deepCopy)

/*==================================== Question No 26 =========================================
object
======================================= Answer =====================================*/
// const obj = {name : 'Aziz',
//     course : 'web',
//     city  :'karachi'
// }
// obj.center = 'headoffice'
// console.log(obj.hasOwnProperty('course'));
// obj.city = 'islamabad';
// delete obj.city
// console.log(obj)


/*==================================== Question No 27 =========================================
check palindrome
======================================= Answer =====================================*/
// let str = prompt('enter string')
// let need = '';
// for(let i = str.length-1;i>= 0;i--){need = need + str[i]};
// console.log(need)
// if(str == need){console.log('palindrome')}
// else{console.log('not palindrome')}




/*==================================== Question No 28 =========================================
ternary operator
======================================= Answer =====================================*/
// let num = prompt('enter number');
// let condition = num % 2 == 0;
// let result = condition ? 'even' : 'odd';
// console.log(result)

/*==================================== Question No 29 =========================================
default parameter
======================================= Answer =====================================*/
// function calculate(a,b = 20){return ans = a + b;}
// let result = calculate(2);
// console.log(result)

/*==================================== Question No 30 =========================================
rest parameter /operator
======================================= Answer =====================================*/
// function show(fruit1,fruit2,...rest){console.log(rest);
//     console.log(fruit1);
//     console.log(fruit2)
// }
// show('mango','apple','dates','guava','dates','guava','dates','guava',{class :'Matric',city : 'Karachi'})

/*==================================== Question No 31 =========================================
enhanced object literals
======================================= Answer =====================================*/
// let name = 'Hamid';
// let age = 30;
// let clas = 'Matric';
// let obj = {name,
//     age,
//     clas 
// }
// console.log(obj);
// console.log(obj.age);

/*==================================== Question No 32 =========================================
object destructuring
======================================= Answer =====================================*/
// const obj = { name : 'pervaiz',
//     age : 20,
//     city : 'karachi'
// }
// const {name,age,city}= obj;
// console.log(name);
// console.log(city)


/*==================================== Question No 33 =========================================
array destructuring
======================================= Answer =====================================*/
// let [name,age,city] = ['Younis',32,'karachi'];
// console.log(name);
// console.log(city)

/*==================================== Question No 34 =========================================
itrator of/in
======================================= Answer =====================================*/
// let array = ['mango','apple','banana'];
// for(let item of array){console.log(item)}
// for(let ind in array){console.log(ind)}

// const obj = {name : 'klsoom',
//     class : 'Matric',
//     city : 'kohat'
// }
// for(let item in obj){console.log(`${item} : ${obj[item]}`)}


/*==================================== Question No 35 =========================================
Object.keys(obj).length
======================================= Answer =====================================*/
// let obj = {name : 'Aziz',
//     class : 'web',
//     city : 'karachi'
// }
// let display = document.getElementById('ul');
// for(let item in obj){display.innerHTML += `<li>${item} : ${obj[item]}</li>
// `}
// console.log(Object.keys(obj).length
// )

/*==================================== Question No 36 =========================================
leap year()
======================================= Answer =====================================*/
// let year = prompt('enter year');
// if((year % 4 == 0 && year%100 != 0)||(year % 400 == 0)){console.log('leap year')}
// else{console.log('not leap year')}

/*==================================== Question No 37 =========================================
array methods
======================================= Answer =====================================*/
// let fruits = ['apple','mango','banana'];
// fruits.push('guava');
// fruits.unshift('watermelon');
// // let pop = fruits.pop();
// // console.log(pop);
// // let shift = fruits.shift();
// // console.log(shift)
// let spl = fruits.splice(0,0,'carrot');
// console.log(spl)
// console.log(fruits);
// // let slice = fruits.slice(0,2)
// // console.log(slice);


/*==================================== Question No 38 =========================================
reverse an array
======================================= Answer =====================================*/
// let fruits = ['apple','mango','banana'];
// // let reverse = fruits.reverse();
// // console.log(reverse)
// let frui = [];
// for(let i = fruits.length-1;i >=0;i--){frui.push(fruits[i])};
// console.log(frui)

/*==================================== Question No 39 =========================================
reverse array of number by for loop
======================================= Answer =====================================*/
// let num = [10,11,12,13,14,15];
// // let reverse = num.reverse();
// // console.log(reverse)
// let reverse = [];
// for(let i = num.length-1;i >=0;i--){reverse.push(num[i])};
// console.log(reverse)

/*==================================== Question No 40 =========================================
slice
======================================= Answer =====================================*/

// let fruits = ['apple','mango','banana'];
// let copy = fruits.slice(fruits.length-56);
// console.log(copy)



/*==================================== Question No 41 =========================================
if else
======================================= Answer =====================================*/
// let age = prompt('enter age');
// if(age >=18){let education = prompt('enter education');
//     if(education == 'matric'){let city = prompt('enter city');
//         if(city == 'kot'){console.log('you are eligible')}
//         else{console.log('you are not eligible')}
//     }
//     else{console.log('you have not required qualification')}
// }
// else{console.log('you are child')}




/*==================================== Question No 42 =========================================
localstorage
======================================= Answer =====================================*/


// this function runs when the page loads
// window.onload = function(){let savedName = localStorage.getItem('username');
//     if(savedName){document.getElementById('greeting').textContent = `welcomebak,${savedName}`;
// document.getElementById('nameInput').value = savedName;}
// }

// this function is used for save name in local storage
// function saveName(){let name = document.getElementById('nameInput').value;
//     if(name.trim()=== ''){alert('plz enter your name');
//         return;
//     }
//     localStorage.setItem('username',name);
//     document.getElementById('greeting').textContent = `welcome back, ${name}`;
//     alert('Name saved!')
// }
// this function is used for remove name from local storage
// function clearName(){localStorage.removeItem('username');
//     document.getElementById('greeting').textContent = 'welcome';
//     document.getElementById('nameInput').value = '';
//     alert('name removed')
// }



/*==================================== Question No 43 =========================================
todo list
======================================= Answer =====================================*/
// function saveData(){let get = document.getElementById('input').value;
//     if(get == ''){alert('plz enter data');
//         return
//     }
//     let getFromLocalStorage = localStorage.getItem('data');
//     if(getFromLocalStorage === null){getFromLocalStorage = []}
//     else{getFromLocalStorage = JSON.parse(getFromLocalStorage)}
//     getFromLocalStorage.push(get);
//     getFromLocalStorage = JSON.stringify(getFromLocalStorage);
//     localStorage.setItem('data',getFromLocalStorage);
//     document.getElementById('input').value = '';
//     document.getElementById('input').focus();
//     let getData = localStorage.getItem('data');
   
//     show()
// }
// function show(){let result = document.getElementById('ul');
//     let getList = localStorage.getItem('data');
//     getList = JSON.parse(getList);
//     result.innerHTML = '';
//     for(let i = 0; i < getList.length;i++){
//         let li = document.createElement('li');
//         let liContent = document.createTextNode(getList[i]);
//         li.appendChild(liContent);
//         result.appendChild(li);
//         let btn = document.createElement('button');
//         let btnContent = document.createTextNode('Delete');
//         btn.appendChild(btnContent);
//         result.appendChild(btn);
//         btn.setAttribute('onclick',`deleting(${i})`);
//         let editBtn = document.createElement('button');
//         let editBtnContent = document.createTextNode('Edit');
//         editBtn.appendChild(editBtnContent); 
//         result.appendChild(editBtn)
//     }
// }
 
// function deleting(index){let get = localStorage.getItem('data');
//     get = JSON.parse(get);
//     get.splice(index,1);
//     get = JSON.stringify(get);
//     localStorage.setItem('data',get);
//     show()
// }

// function edit(index){}
/*==================================== Question No 44 =========================================
repeat
======================================= Answer =====================================*/
// 38301*********1 / 38301-3487640-1
// let str = "38301-3487640-1";
// let partOne = str.slice(0,5);
// console.log(partOne);
// let part2 = str.slice(5,14);
// console.log(part2);
// let part3 = str.slice(-1);
// console.log(part3);
// let pattern = "*".repeat(9);
// console.log(pattern);
// let final = partOne + pattern + part3;
// console.log(final)


/*==================================== Question No 45 =========================================
attribute
======================================= Answer =====================================*/
// let img = document.getElementById('img');
// console.log(img);
// console.log(img.hasAttribute('src'));
// console.log(img.getAttribute('src'));
// img.setAttribute('lenght','200px');
// console.log(img)


/*==================================== Question No 46 =========================================
recursive function
======================================= Answer =====================================*/
// function countdown(n) {
//   if (n === 0) {   // base case (stop condition)
//     console.log("Done!");
//     return;
//   }
//   console.log(n);
//   countdown(n - 1); // recursive call
// }

// countdown(5);





/*==================================== Question No 47 =========================================
Count Up

Write a recursive function that prints numbers from 1 up to N.
👉 Example: countup(5) →

1
2
3
4
5
======================================= Answer =====================================*/

// function countUp(n,current = 1){if(current > n){return}
// console.log(current);
// countUp(n, current + 1)}
// countUp(8)



/*==================================== Question No 48 =========================================
Reverse a String

Write a recursive function that reverses a string.
👉 Example: reverse("cat") → "tac"
======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/



/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================
https://themewagon.com/themes/free-bootstrap-4-html5-web-developer-portfolio-website-template-satner/
======================================= Answer =====================================*//*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/




/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/



/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================
https://themewagon.com/themes/free-bootstrap-4-html5-web-developer-portfolio-website-template-satner/
======================================= Answer =====================================*//*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/




/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/



/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================
https://themewagon.com/themes/free-bootstrap-4-html5-web-developer-portfolio-website-template-satner/
======================================= Answer =====================================*/