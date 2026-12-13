// 1

var city = prompt("ENTER A NAME OF CITY :");
if (city === "karachi") {
    document.write("WELCOME TO CITY OF LIGTHS <br> <br>");
}

// 2

var gender = prompt("ENETR YOUR GENDER :");
if (gender == "male") {
    document.write("GOOD MORNING SIR <br> <br>");
} else {
    document.write("GOOD MORNING MAAM<br> <br>");
}

// 3

var color = prompt("ENTER A COLOR FROM TRAFFIC LIGHT");
if (color == "red") {
    document.write("MUST STOP <br> <br>");
} else if (color == "yellow") {
    document.write("READY TO MOVE <br> <br>");
} else {
    Document.write("MOVE NOW <br> <br>");
}

// 4

var fuel = prompt("ENTER YOUR FUEL IN LITERS");
if (fuel <= 0.25) {
    document.write("please refill the fuel in your car <br> <br>");
} else {
    document.write("your are good to go <br> <br>");
}

// 5

var a = 4;
if (++a === 5) {
    document.write("given condition for variable a is true <br> <br>");
}

var b = 82;
if (b++ === 83) {
    document.write("given condition for variable b is true <br> <br>");
}
var c = 12;
if (c++ === 13) {
    document.write("condition 1 is true <br> <br>");
}
if (c === 13) {
    document.write("condition 2 is true <br> <br>");
}
if (++c < 14) {
    document.write("condition 3 is true <br> <br>");
}
if (c === 14) {
    document.write("condition 4 is true <br> <br>");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    document.write("The cost equals <br> <br>");
}
if (true) {
    document.write("True <br> <br>");
}
if (false) {
    document.write("False <br> <br>");
}

if ("car" < "cat") {
    document.write("car is smaller than cat <br> <br>");
}

// 6

var sub1 = Number(prompt("ENTER YOUR MARKS IN FIRST SUBJECT :"));
var sub2 = Number(prompt("ENTER YOUR MARKS IN SECOND SUBJECT :"));
var sub3 = Number(prompt("ENTER YOUR MARKS IN THIRD SUBJECT :"));
var obtainedMarks = sub1 + sub2 + sub3;
if (obtainedMarks < 300) {
    var totalMarks = 300;
    document.write("TOTAL MARKS ARE 300 : <br> <br>");
    document.write(
        "YOUR OBTAINED MARKS IN ALL SUBJECTS ARE :" +
            totalMarks +
            "<br> <br>"
    );
    var percentage = (obtainedMarks / totalMarks) * 100;
    document.write(
        "YOUR PERCENTAGE IS : " + percentage + "%" + "<br> <br>",
    );
    if (percentage >= 80 && percentage) {
        document.write("YOUR GRADE IS A1" + "<br> br>");
        document.write("REMARKS : EXCELLENT " + "<br> <br>");
    } else if (percentage >= 70) {
        document.write("YOUR GRADE IS A" + "<br> <br>");
        document.write("REMARKS : GOOD " + "<br> <br>");
    } else if (percentage >= 60) {
        document.write("YOUR GRADE IS B" + "<br> <br>");
        document.write("REMARKS : YOU NEED TO IMPROVE" + "<br> <br>");
    } else if (percentage < 60) {
        document.write("YOUR GRADE IS F" + "<br> <br>");
        document.write(
            "REMARKS : SORRY BRO , BELIVE ME YOU NEED TO RESTART YOUR LIFE YOU ARE NOTHING BUT BURDEN ON YOUR FAMILY ",
        );
    }
} else {
    document.write("ENTER VALID MARKS <br> <br>");
}

// 7

var num = 6;
var guessNum = prompt("GUESS A NUMBE R FROM 1 TO 10");
if (guessNum == num) {
    document.write("BINGO! YOU GUESSED THE CORRECT NUMBER <br> <br> ");
} else if (guessNum == num + 1 || num - 1) {
    document.write("CLOSE ENOUGH TO CORRECT ANSWER <br> <br>");
}

// 8

var num = prompt("ENTER A NUMBE RTO CHECK IF IT IS DIVISIBLE BY 3 OR NOT");
var mod = num % 3;
if (mod == 0) {
    document.write("THE NUMBER IS DIVISIBLE BY 3 <br> <br>");
} else {
    document.write("IT IS NOT DIVISIBLE BY 3 <br> <br>");
}

// 9

var num = prompt("ENTER A NUMBER");
var modu = num % 2;
if (modu == 0) {
    document.write("IT IS AN EVEN NUMBER <br> <br>");
} else {
    document.write("IT IS AN ODD NUMBER <br> <br>");
}

// 10

var temp = prompt("ENTER TEMPRATURE");
if (temp > 40) {
    document.write("ITS HOT OUTSIDE <br> <br>");
} else if (temp > 30) {
    document.write("THE WEATHER IS NORMAL TODAY <br> <br>");
} else if (temp > 20) {
    document.write("THE WEATHER IS COLD TODAY <br> <br>");
}

// 11

var num1 = Number(prompt("enter first number "));
var num2 = Number(prompt("enter second number "));
var operator = prompt("enter an opertaor from + - * /");
if (operator == "+") {
    document.write("sum of num1 and num 2 is " + num1 + num2 + "<br> <br>");
} else if (operator == "-") {
    document.write("sub of num1 and num 2 is" + num1 - num2 + "<br> <br>");
} else if (operator == "*") {
    document.write("product of num1 and  um 2 is " + num1 * num2 + "<br> <br>");
} else if (operator == "/") {
    document.write("divison of num1 and num 2 is " + a / b + "<br> <br>");
} else {
    document.write("invalid operator <br> <br>");
}
