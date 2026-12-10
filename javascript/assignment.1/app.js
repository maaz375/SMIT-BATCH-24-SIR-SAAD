                                        //  1

let character = prompt("Enter character");
let ascii = character.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    document.write("It's a number <br> <br>");
}
else if (ascii >= 65 && ascii <= 90) {
    document.write("It's an UPPERCASE Letter <br> <br>");
}
else if (ascii >= 97 && ascii <= 122) {
    document.write("It's an lowecase Letter <br> <br>");
} else {
    document.write("Invalid character <br> <br>");
}






                                        //    2

let num1 = Number(prompt("Enter first number"));
let num2 = Number(prompt("Enter second number"));

if (num1 > num2) {
    document.write(num1 + " is larger <br> <br>");
}
else if (num2 > num1) {
    document.write(num2 + " is larger <br> <br>");
}
else {
    document.write("Enter number <br> <br>");
}







                                        // 3

let num = Number(prompt("Enter a number"));

if (num > 0) {
    document.write("Positive Number <br> <br>");
}
else if (num < 0) {
    document.write("Negative Number <br> <br>");
}
else {
    document.write("Zero <br> <br>");
}









                                        //  4

let char = prompt("Enter a character");

if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    document.write("true <br> <br>");
}
else if (char === "A" || char === "E" || char === "I" || char === "O" || char === "U") {
    document.write("true <br> <br>");
}
else {
    document.write("false <br> <br>");
}













                                        //  5

let correctPassword = "12345";

let userPassword = prompt("Enter your password");

if (userPassword === "") {
    document.write("Please enter your password <br> <br>");
}
else if (userPassword !== "") {
    if (userPassword === correctPassword) {
        document.write("Correct! The password you entered matches the original password <br> <br>");
    }
    else {
        document.write("Incorrect password <br> <br>");
    }
}







//                                        6

var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}

document.write(greeting + " <br> <br>");











//                                     7

let time = Number(prompt("Enter time in 24 hours format (e.g. 1900)"));

if (time >= 0 && time < 1200) {
    document.write("Good morning");
}
else if (time >= 1200 && time < 1700) {
    document.write("Good afternoon");
}
else if (time >= 1700 && time < 2100) {
    document.write("Good evening");
}
else if (time >= 2100 && time <= 2359) {
    document.write("Good night");
}
else {
    document.write("Invalid time");
}