// Q1. Alert

function q1() {
    let message = "Welcome to JavaScript";

    alert(message);

    document.getElementById("result1").innerHTML = message;
}


// Q2. Alert with Variable

function q2() {
    let studentName = prompt("Enter your name");

    if (studentName === null) return;

    alert(studentName);

    document.getElementById("result2").innerHTML = studentName;
}


// Q3. var

function q3() {
    var firstName = prompt("Enter your first name");
    var lastName = prompt("Enter your last name");

    console.log(firstName, lastName);

    document.getElementById("result3").innerHTML =
        "First Name: " + firstName +
        "\nLast Name: " + lastName;
}


// Q4. let

function q4() {
    let age = 15;

    age = 16;

    console.log(age);

    document.getElementById("result4").innerHTML =
        "Updated Age: " + age;
}


// Q5. const

function q5() {
    const country = prompt("Enter your country name");

    console.log(country);

    document.getElementById("result5").innerHTML =
        "Country: " + country;
}


// Q6. Prompt

function q6() {
    let userName = prompt("Enter your name");

    if (userName === null) return;

    let message = "Welcome " + userName;

    alert(message);

    document.getElementById("result6").innerHTML = message;
}


// Q7. Prompt with Numbers

function q7() {
    let num1 = Number(prompt("Enter first number"));
    let num2 = Number(prompt("Enter second number"));

    let sum = num1 + num2;

    console.log("Sum = " + sum);

    document.getElementById("result7").innerHTML =
        "Sum = " + sum;
}


// Q8. Arithmetic Operators

function q8() {
    let a = 20;
    let b = 10;

    let addition = a + b;
    let subtraction = a - b;
    let multiplication = a * b;
    let division = a / b;

    console.log("Addition = " + addition);
    console.log("Subtraction = " + subtraction);
    console.log("Multiplication = " + multiplication);
    console.log("Division = " + division);

    document.getElementById("result8").innerHTML =
        "Addition = " + addition +
        "\nSubtraction = " + subtraction +
        "\nMultiplication = " + multiplication +
        "\nDivision = " + division;
}


// Q9. Modulus Operator

function q9() {
    let num = Number(prompt("Enter a number"));

    let remainder = num % 2;

    console.log("Remainder = " + remainder);

    document.getElementById("result9").innerHTML =
        "Remainder = " + remainder;
}


// Q10. Mini Calculator

function q10() {
    let num1 = Number(prompt("Enter first number"));
    let num2 = Number(prompt("Enter second number"));

    let addition = num1 + num2;
    let subtraction = num1 - num2;
    let multiplication = num1 * num2;

    let division;

    if (num2 === 0) {
        division = "Cannot divide by zero";
    } else {
        division = num1 / num2;
    }

    console.log("Addition = " + addition);
    console.log("Subtraction = " + subtraction);
    console.log("Multiplication = " + multiplication);
    console.log("Division = " + division);

    document.getElementById("result10").innerHTML =
        "Addition = " + addition +
        "\nSubtraction = " + subtraction +
        "\nMultiplication = " + multiplication +
        "\nDivision = " + division;
}