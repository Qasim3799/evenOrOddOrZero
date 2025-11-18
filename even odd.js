const form = document.querySelector('form');
const result = document.getElementById('result-div');
const numberInput = document.getElementById('number-input')



const checkEvenOrOdd = (event) => {
    event.preventDefault();

    const number = parseInt(numberInput.value)

    // if(number === 0){
    //     result.textContent = 'Zero'
    // }

    // else if(number % 2 == 1){
    //     result.textContent = 'Odd'
    // }

    // else{
    //     result.textContent = 'Even'
    // }


    // Using ternary operartors instead of if statements

    evenOrOddOrZero = number === 0 ? 'Zero' : number % 2 === 1 ? 'Odd' : 'Even'

    result.textContent = evenOrOddOrZero


}