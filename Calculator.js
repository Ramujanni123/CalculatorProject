const inputValue = document.getElementById('inputValue');

function appendValue(input)
{
    inputValue.value += input;
}

function removeAll()
{
    inputValue.value = "";
}

function Delete()
{
    inputValue.value = inputValue.value.slice(0,-1);
}

function calculate() {

        try {
            inputValue.value = eval(inputValue.value);
        } catch (error) {
            console.error(error);
            inputValue.value = "Error";
        }
}

const icon = document.querySelector('.icon');
const menu = document.querySelector('.menu');

icon.addEventListener('click',()=> {
    menu.classList.toggle('open');
})

let blue = document.querySelector('.blue');
let orange = document.querySelector('.orange');
let red = document.querySelector('.red');
let purple = document.querySelector('.purple');
let pink = document.querySelector('.pink');


blue.addEventListener('click',()=> {
    document.body.classList.add('blue');
    document.body.classList.remove('orange');
    document.body.classList.remove('red');
    document.body.classList.remove('purple');
    document.body.classList.remove('pink');
    menu.classList.remove('open');
})

orange.addEventListener('click',()=> {
    document.body.classList.remove('blue');
    document.body.classList.add('orange');
    document.body.classList.remove('red');
    document.body.classList.remove('purple');
    document.body.classList.remove('pink');
    menu.classList.remove('open');
})

red.addEventListener('click',()=> {
    document.body.classList.remove('blue');
    document.body.classList.remove('orange');
    document.body.classList.add('red');
    document.body.classList.remove('purple');
    document.body.classList.remove('pink');
    menu.classList.remove('open');
})

purple.addEventListener('click',()=> {
    document.body.classList.remove('blue');
    document.body.classList.add('orange');
    document.body.classList.remove('red');
    document.body.classList.add('purple');
    document.body.classList.remove('pink');
    menu.classList.remove('open');
})

pink.addEventListener('click',()=> {
    document.body.classList.remove('blue');
    document.body.classList.add('orange');
    document.body.classList.remove('red');
    document.body.classList.remove('purple');
    document.body.classList.add('pink');
    menu.classList.remove('open');
})





