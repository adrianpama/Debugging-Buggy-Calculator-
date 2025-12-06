<script>
    document.getElementById('calculateBtn').addEventListener('click', () => {
        // Convert input values to numbers
        const num1 = parseFloat(document.getElementById('num1').value);
        const num2 = parseFloat(document.getElementById('num2').value);
        const op = document.getElementById('operation').value;

        if (isNaN(num1) || isNaN(num2)) {
            alert("Please enter valid numbers!");
            return;
        }

        let result;

        if(op === "add") {
            result = num1 + num2;
        } else if(op === "subtract") {
            result = num1 - num2;
        } else if(op === "multiply") {
            result = num1 * num2;
        } else if(op === "divide") {
            if (num2 === 0) {
                alert("Cannot divide by zero!");
                return;
            }
            result = num1 / num2;
        }

        document.getElementById('result').textContent = result;
    });
</script>
