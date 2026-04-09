class Calculator {
    constructor(displayOp, displayRes) {
        this.displayOp = displayOp;
        this.displayRes = displayRes;
        this.clear();
    }

    clear() {
        this.currentValue = '';
        this.previousValue = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentValue = this.currentValue.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentValue.includes('.')) return;
        this.currentValue = this.currentValue.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentValue === '') return;
        if (this.previousValue !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousValue = this.currentValue;
        this.currentValue = '';
        this.updateDisplay();
    }

    compute() {
        let result;
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+': result = prev + current; break;
            case '−': result = prev - current; break;
            case '×': result = prev * current; break;
            case '÷': result = prev / current; break;
            default: return;
        }

        this.currentValue = result;
        this.operation = undefined;
        this.previousValue = '';
        this.updateDisplay();
    }

    formatNumber(number) {
        if (number === '') return '';
        const stringNum = number.toString();
        const integer = parseFloat(stringNum.split('.')[0]);
        const decimal = stringNum.split('.')[1];
        let display;

        if (isNaN(integer)) {
            display = '';
        } else {
            display = integer.toLocaleString('es-ES');
        }

        return decimal != null ? `${display},${decimal}` : display;
    }

    updateDisplay() {
        this.displayRes.innerText = this.formatNumber(this.currentValue) || '0';
        if (this.operation != null) {
            this.displayOp.innerText = `${this.formatNumber(this.previousValue)} ${this.operation}`;
        } else {
            this.displayOp.innerText = '';
        }
    }
}

// Inicialización
const displayOp = document.getElementById('operacion');
const displayRes = document.getElementById('resultado');
const calculator = new Calculator(displayOp, displayRes);

// Event Listeners para números
document.querySelectorAll('.btn-numero').forEach(button => {
    button.addEventListener('click', () => calculator.appendNumber(button.innerText));
});

// Event Listeners para operadores
document.querySelectorAll('.btn-operador').forEach(button => {
    button.addEventListener('click', () => {
        const op = button.getAttribute('data-op');
        calculator.chooseOperation(op);
    });
});