
const previousOperationText = document.querySelector("#previous-operation")
const currentOperationText = document.querySelector("#current-operation")
const buttons = document.querySelectorAll("#buttons-container button")



//Seleçao dos elementos

class Calculator {
    constructor(previousOperationText, currentOperationText){
        this.previousOperationText = previousOperationText;
        this.currentOperationText = currentOperationText;
        this.currentOperation = "";
    }
    
    //adiciona o digito a calculadora
    addDigit(digit) {
        //checa se operacao atual ja tem 1 digito
        if (digit === "." && this.currentOperationText.innerText.includes(".")){
            return;
        }

        this.currentOperation = digit;
        this.updateScreen()
    };

    //processar todos as operaçoes da calculadora
    processOperation(operation){
        

        //pegar valor atual e anterior
        let operationValue
        const previous = +this.previousOperationText.innerText;
        const current = +this.currentOperationText.innerText;

        switch(operation) {
            case "+":
                operationValue = previous + current
                this.updateScreen(operationValue, operation, current, previous)
                break;
            default:
                return;
        }

    }
    
    //Troca os valores da tela da calculadora
    updateScreen(operationValue = null, operation = null, current = null, previous = null) {

        if (operationValue === null){
            this.currentOperationText.innerText += this.currentOperation; 
        } else {
            //Checar se o valor é zero, se for apenas adicionar valor atual
            if(previous === 0){
                operationValue = current
            }

            //Adicionar valor atual para anterior
            this.previousOperationText.innerText = `${operationValue} ${operation}`
            this.currentOperationText.innerText = "";
        }
    }
}


const calc = new Calculator(previousOperationText, currentOperationText);
buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        
        const value = e.target.innerText;

        if(+value >= 0 || value === "."){
            calc.addDigit(value)
        } else {
            calc.processOperation(value)
        }
    })
});