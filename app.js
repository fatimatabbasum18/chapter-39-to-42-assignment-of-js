// problem 1
function power(a,b){

    return Math.pow(a,b)

}
document.writeln(power(2,3))

// problem 2

function isLeapYear(year) {

    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        document.writeln(year + " is a Leap Year");
    } else {
        document.writeln(year + " is not a Leap Year");
    }

}

let year = Number(prompt("Enter a year"));
isLeapYear(year);

// problem 3

function semiPerameter(a,b,c){
    return (a+b+c)/2
}
function triangleArea(a,b,c){
    let s = semiPerameter(a,b,c);
    return Math.sqrt(s*(s-a)*(s-b)*(s-c))
}
console.log(triangleArea(3,4,5));


// problem 4
function average(marks1, marks2, marks3) {
    return (marks1 + marks2 + marks3) / 3;
}

function percentage(marks1, marks2, marks3) {
    let totalMarks = 300;
    let obtainedMarks = marks1 + marks2 + marks3;
    return (obtainedMarks / totalMarks) * 100;
}

function mainFunction() {
    let marks1 = Number(prompt("Enter marks of Subject 1"));
    let marks2 = Number(prompt("Enter marks of Subject 2"));
    let marks3 = Number(prompt("Enter marks of Subject 3"));

    let avg = average(marks1, marks2, marks3).toFixed(2);
    let per = percentage(marks1, marks2, marks3).toFixed(2);


    document.writeln("Average: " + avg + "<br>");
    document.writeln("Percentage: " + per + "%");
}

mainFunction();

// problem 5

function customIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1;
}

let text = prompt("Enter a string");
let character = prompt("Enter a character");

document.writeln(customIndexOf(text, character));


// problem 6


function removeVowels(sentence) {
    let result = "";

    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i];

        if (
            ch !== "a" &&
            ch !== "e" &&
            ch !== "i" &&
            ch !== "o" &&
            ch !== "u" &&
            ch !== "A" &&
            ch !== "E" &&
            ch !== "I" &&
            ch !== "O" &&
            ch !== "U"
        ) {
            result += ch;
        }
    }

    return result;
}

let sentence = prompt("Enter a sentence");
document.writeln(removeVowels(sentence));



// problem 8


function toMeters(km) {
    return km * 1000;
}

function toFeet(km) {
    return km * 3280.84;
}

function toInches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

let km = Number(prompt("Enter distance in kilometers"));

document.writeln("Meters: " + toMeters(km) + "<br>");
document.writeln("Feet: " + toFeet(km) + "<br>");
document.writeln("Inches: " + toInches(km) + "<br>");
document.writeln("Centimeters: " + toCentimeters(km));



// problem 9

function calculateOvertime(hours) {

    if (hours > 40) {
        let overtimeHours = hours - 40;
        let overtimePay = overtimeHours * 12;
        return overtimePay;
    } else {
        return 0;
    }

}

let hoursWorked = Number(prompt("Enter total working hours"));

let pay = calculateOvertime(hoursWorked);

document.writeln("Overtime Pay = Rs. " + pay);


// problem 7
function countSuccessiveVowels(str) {
    let count = 0;

    for (let i = 0; i < str.length - 1; i++) {
        switch (str[i].toLowerCase() + str[i + 1].toLowerCase()) {
            case "aa":
            case "ae":
            case "ai":
            case "ao":
            case "au":
            case "ea":
            case "ee":
            case "ei":
            case "eo":
            case "eu":
            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":
            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":
            case "ua":
            case "ue":
            case "ui":
            case "uo":
            case "uu":
                count++;
                break;
        }
    }

    return count;
}

let txt = prompt("Enter a sentence");
document.writeln("Successive vowels: " + countSuccessiveVowels(txt));



