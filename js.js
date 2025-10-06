window.onload = function () {
    let inputField = document.getElementById('inputField');
    let buttonRavno = document.getElementById('ravno');
    let butDigits = document.querySelectorAll('.digits-wrap button');
    let butMathOperations = document.querySelectorAll('.math-wrap button');
    let number1 = 0;
    let number2 = 0;
    let clean = 0;
    let mathOperation = ''

    butDigits.forEach(
        (el) => {
        el.addEventListener('click', (e) => {
            console.log(e.target.innerText);
            if (clean === 1) {
                inputField.value = '';
                clean = 0;
            }
            inputField.value = inputField.value + e.target.innerText;
        })
    })
    butMathOperations.forEach(
        (el) => {
            el.addEventListener('click', (e) => {
                if (e.target.innerText !== '=') {
                    number1 = inputField.value;
                    clean = 1;
                    console.log(e.target.innerText);
                }
            })
        }
    )


    buttonRavno.addEventListener('click', () => {
        console.log(number1);
        console.log(mathOperation)
        console.log(inputField.value)

        if (mathOperation === '+')  {
          inputField.value = number1 +number1 + +inputField.value;
      }
        if (mathOperation === '-')  {
            inputField.value = number1 +number1 - +inputField.value;
        }
        if (mathOperation === '*')  {
            inputField.value = number1 +number1 * +inputField.value;
        }
        if (mathOperation === '/')  {
            inputField.value = number1 +number1 / +inputField.value;
        }
    })
}

// TODO
// бак диление на нол0