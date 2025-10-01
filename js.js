window.onload = function () {
    let inputField = document.getElementById('inputField');
    let butDigits = document.querySelectorAll('.digits-wrap button');
    let butMathOperations = document.querySelectorAll('.math-wrap button');
    let clean = 0;
    let number1 = 0;
    let number2 = 0;

    butDigits.forEach((el) => {
        el.addEventListener('click', (e) => {
            console.log(e.target.innerText)
            inputField.value = inputField.value + e.target.innerText;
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
                number1 = inputField.value;
                clean = 1;
                console.log(e.target.innerText);
            })
        }
    )


}