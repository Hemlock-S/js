const usernameInput = document.querySelector('#username');
const p = document.querySelector('p');
const form = document.querySelector('form');

// usernameInput.addEventListener('click',  () => {
//     console.log('Input clicked!!');
// });

// usernameInput.addEventListener('dblclick',  () => {
//     console.log('Input double clicked!!');
// });

// let inputVal;

// ? here, perameter received an event object
// ? input -> when we write a word
// usernameInput.addEventListener('input',  (e) => {
//     // console.log(e.target.value);
//     inputVal = e.target.value;
//     p.innerText = e.target.value;
//     // console.log('Input event fired!!');
// }); 

// ? change -> when we submit and change the value
// usernameInput.addEventListener('change',  (e) => {
//     inputVal = e;
//     console.log(inputVal);
//     p.innerText = e.target.value;
// }); 

// ? focus -> when we focus to input field
// usernameInput.addEventListener('focus',  (e) => {
//     console.log(e);
// }); 

// ? blur -> when we remove the focus
// usernameInput.addEventListener('blur',  (e) => {
//     console.log(e.type);
// }); 

form.addEventListener('click', function(e){
    e.preventDefault();
    console.log(e.target);
    console.log(e.currentTarget);
    
    // const myFormdata = new FormData(form);
    // console.log(myFormdata);
    // for(const p of myFormdata.entries()){
    //     console.log(p);
    // }
    
    // console.log('Form submitted!');
});