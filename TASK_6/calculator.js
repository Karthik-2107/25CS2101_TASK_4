function multiplication() {

    let firstValue =
        Number(document.getElementById("valueA").value);

    let secondValue =
        Number(document.getElementById("valueB").value);

    let result = firstValue * secondValue;

    document.getElementById("answer").textContent =
        "Result: " + result;
}


function division() {

    let firstValue =
        Number(document.getElementById("valueA").value);

    let secondValue =
        Number(document.getElementById("valueB").value);

    if (secondValue === 0) {

        document.getElementById("answer").textContent =
            "Cannot divide by zero";

    } else {

        let result = firstValue / secondValue;

        document.getElementById("answer").textContent =
            "Result: " + result;
    }
}


document
    .getElementById("multiplyBtn")
    .addEventListener("click", multiplication);


document
    .getElementById("divideBtn")
    .addEventListener("click", division);