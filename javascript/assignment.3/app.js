// 1.
let studentL = [];

// 2.
let studentO = new Array();

// 3.
let stringArr = ["Red", "Green", "Blue", "Yellow"];

// 4
let numArr = [85, 92, 78, 95, 88];

// 5.
let boolenArr = [true, false, true, false];

// 6.
let mixedArr = ["Ali", 20, true, null, { city: "Karachi" }];

// 7.

let qualifications = [
    "SSC",
    "HSC",
    "BCS",
    "BS",
    "BCOM",
    "MS",
    "M. Phil.",
    "PhD",
];

document.write("<h2>Qualifications:</h2>");
document.write("1) " + qualifications[0] + "<br>");
document.write("2) " + qualifications[1] + "<br>");
document.write("3) " + qualifications[2] + "<br>");
document.write("4) " + qualifications[3] + "<br>");
document.write("5) " + qualifications[4] + "<br>");
document.write("6) " + qualifications[5] + "<br>");
document.write("7) " + qualifications[6] + "<br>");
document.write("8) " + qualifications[7] + "<br>");

// 8
let students = ["Michael", "John", "Tony"];
let scores = [320, 230, 480];
let totalMarks = 500;

document.write(
    "Score of " +
        students[0] +
        " is " +
        scores[0] +
        ". Percentage: " +
        (scores[0] / totalMarks) * 100 +
        "%<br>",
);
document.write(
    "Score of " +
        students[1] +
        " is " +
        scores[1] +
        ". Percentage: " +
        (scores[1] / totalMarks) * 100 +
        "%<br>",
);
document.write(
    "Score of " +
        students[2] +
        " is " +
        scores[2] +
        ". Percentage: " +
        (scores[2] / totalMarks) * 100 +
        "%<br>",
);

// 9

let colors = ["Red", "Green", "Blue"];
document.write(colors + "<br><br>");

let startColor = prompt(" What color do you want to add to the beginning?");
if (startColor) {
    colors.unshift(startColor);
}
document.write(colors.join(", ") + "<br><br>");

let endColor = prompt("What color do you want to add to the end?");
if (endColor) {
    colors.push(endColor);
}
document.write(colors.join(", ") + "<br><br>");

colors.unshift("Purple", "Orange");
document.write(colors.join(", ") + "<br><br>");

colors.shift();
document.write(colors.join(", ") + "<br><br>");

colors.pop();
document.write(colors.join(", ") + "<br><br>");

let addIndex = parseInt(prompt("At which index do you want to add a color?"));
let addColorName = prompt(" Enter the color name to add:");
if (!isNaN(addIndex) && addColorName) {
    colors.splice(addIndex, 0, addColorName);
}
document.write(addIndex + " </b> " + colors.join(", ") + "<br><br>");

let delIndex = parseInt(
    prompt("At which index do you want to delete colors?"),
);
let delCount = parseInt(prompt("How many colors do you want to delete?"));
if (!isNaN(delIndex) && !isNaN(delCount)) {
    colors.splice(delIndex, delCount);
}
document.write(
    delCount +
        " colors from index " +
        delIndex +
        ":</b> " +
        colors.join(", ") +
        "<br>",
);

// 10
let studentScores = [320, 230, 480, 120];
document.write("Scores of Students : " + studentScores + "<br>");

studentScores.sort((a, b) => a - b);

document.write("Ordered Scores of Students : " + studentScores + "<br>");

// 11
let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(2, 4);

document.write(cities + "<br><br>");
document.write( selectedCities + "<br>");

// 12
var arr = ["This ", " is ", " my ", " cat"];
var singleString = arr.join("");

document.write(arr + "<br><br>");
document.write(singleString + "<br>");

// 13
let fiArray = [];

fiArray.push("Keyboard");
fiArray.push("Mouse");
fiArray.push("Printer");
fiArray.push("Monitor");

document.write(fiArray.join(", ") + "<br><br>");

document.write(fiArray.shift() + "<br>");
document.write(fiArray.shift() + "<br>");
document.write(fiArray.shift() + "<br>");
document.write(fiArray.shift() + "<br>");
