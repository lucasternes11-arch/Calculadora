function appendNumber(value) {
    const display = document.getElementById('display');
    display.value += value;
}
function clearDisplay(){
    document.getElementById('display').value = '';
}

function isOperator(operation) {
    switch (operation) {
        case '+':
            return true;
        case '-':
            return true;
        case '*':
            return true;
        case '/':
            return true;
        default:
            return false;
    }
}

function appendOperation(operation){
    const display = document.getElementById('display');
    const valueDisplay = display.value.trim();

    if (valueDisplay === '' && operation !== '-') return;

    const lastChar = valueDisplay.slice(-1);
    if(isOperator(lastChar)){
        display.value = valueDisplay.slice(0, -1) + operation;
    } else {
        display.value += ` ${operation} `;
    }
}

function setupActionEvents() {
    const keyboard = document.querySelector('.keyboard');

    keyboard.addEventListener('click', (event) => {
        const target = event.target;
        if (target.tagName !== 'BUTTON') return;

        const { action, value } = target.dataset
        switch (action) {
            case 'operation':
                appendOperation(value);
                break;
            case 'clear':
                clearDisplay();
                break;
            case 'number':
                appendNumber(value);
                break;
            case 'equals':
                executeCalculation();
                break;
            default:
            console.warn('Ação desconhecida');
            break;
        }
    })
}

setupActionEvents()