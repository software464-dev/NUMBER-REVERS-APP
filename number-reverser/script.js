function reverseNumber() {
    const numberInput = document.getElementById('number').value;
    const resultDiv = document.getElementById('result');

    if (numberInput === '' || isNaN(numberInput)) {
        showResult('Please enter a valid number!', 'alert-danger');
        return;
    }

    const number = parseInt(numberInput);
    const isNegative = number < 0;
    const absNumber = Math.abs(number);

    // Convert to string, reverse, and convert back to number
    const reversedStr = absNumber.toString().split('').reverse().join('');
    const reversedNumber = parseInt(reversedStr);

    const finalResult = isNegative ? -reversedNumber : reversedNumber;

    showResult(`Original: ${number}<br>Reversed: ${finalResult}`, 'alert-success');
}

function showResult(message, alertClass) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = message;
    resultDiv.className = `mt-4 alert ${alertClass}`;
    resultDiv.style.display = 'block';
}