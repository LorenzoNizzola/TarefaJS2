const screen = document.getElementById("screen");
const result = document.getElementById("resultButton");
const cancel = document.getElementById("cancel");
const erase = document.getElementById("erase");
const buttons = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");

function updateScreen() {
    screen.textContent = expression.join(" ") + " " + currentNumber;
}

function somar(a,b)
{
    return (a+b)
}

function subtrair(a,b)
{
    return (a-b)
}

function multiplicacao(a,b)
{
    return (a*b)
}

function divisao(a,b)
{
    return (a/b)
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        currentNumber += button.textContent;
        updateScreen();
    });
});

operators.forEach(button => {
    button.addEventListener("click", () => {
        expression.push(Number(currentNumber));
        expression.push(button.textContent);
        currentNumber = "";
        updateScreen();
    });
});

let expression = [];
let currentNumber = "";

result.addEventListener("click", () => 
{
    expression.push(Number(currentNumber));

    for (let i = 0; i < expression.length; i++) {

        let resultado;

        switch (expression[i]) {

            case "x":
                resultado = multiplicacao(
                    Number(expression[i - 1]),
                    Number(expression[i + 1])
                );

                expression.splice(i - 1, 3, resultado);
                i--;
                break;

            case "÷":
                resultado = divisao(
                    Number(expression[i - 1]),
                    Number(expression[i + 1])
                );

                expression.splice(i - 1, 3, resultado);
                i--;
                break;
        }
    }

    for (let i = 0; i < expression.length; i++) {

        let resultado;

        switch (expression[i]) {

            case "+":
                resultado = somar(
                    Number(expression[i - 1]),
                    Number(expression[i + 1])
                );

                expression.splice(i - 1, 3, resultado);
                i--;
                break;

            case "-":
                resultado = subtrair(
                    Number(expression[i - 1]),
                    Number(expression[i + 1])
                );

                expression.splice(i - 1, 3, resultado);
                i--;
                break;
        }
    }
    screen.textContent = expression[0];
    currentNumber = expression[0].toString();
    expression = [];
});

cancel.addEventListener("click", () =>
{
    expression = [];
    currentNumber = "";
    screen.textContent = "";
});

erase.addEventListener("click", () => 
{
    currentNumber = currentNumber.slice(0, -1);
    updateScreen();
});