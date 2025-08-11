// // const h1 = document.querySelector('h1');
// const card = document.querySelector('.card');
// const container = document.querySelector('.container')

// // 1st way
// function sayHi(){
//     console.log("Say HI!!!");
// } 

// // 2nd way
// // h1.onClick = sayHi; 


// // 3rd way
// function secondsayHi(){
//     console.log("Second Hi!!!");
// }
// // h1.onClick = secondsayHi;


// // h1.addEventListener('click', sayHi);
// // h1.addEventListener('click', secondsayHi);

// let count = 1;

// card.addEventListener('click', function(){
//     const newCard = document.createElement('div');
//     newCard.classList.add('card');
//     // const newCard = card.cloneNode();
//     // newCard.classList.remove('add-card');
//     newCard.innerText = count++;
//     container.append(newCard);
//     // console.log(newCard);    
// });

// ? new

const container = document.querySelector('.container');
const card = document.querySelector('.card');

let count = 1;

card.addEventListener('click', function(){
    const newCard = document.createElement('div');
    newCard.classList.add('card');
    newCard.innerText = count++;
    container.append(newCard);
});

// TODO: click and double-click event has been here