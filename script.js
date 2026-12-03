
let name = "Kanishka";

let physics = 85;
let chemistry = 75;
let maths = 90;

// Calculate total and percentage
let total = physics + chemistry + maths;
let percentage = total / 3;

console.log("Student Name:", name);
console.log("Total Marks:", total);
console.log("Percentage:", percentage);

// Calculate grade
if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Fail");
}

// Scholarship eligibility
if (percentage > 80 &&
    physics > 60 &&
    chemistry > 60 &&
    maths > 60) {
    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

// Even numbers from 1 to 20
let sum = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }
}

console.log("Sum of even numbers:", sum);
