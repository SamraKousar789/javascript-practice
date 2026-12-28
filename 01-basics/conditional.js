/*SCENARIO:student grade evaluation system. The program should evaluate a student's marks, determine 
their grade, check eligibility, and display an appropriate result.*/
const studentName = "SK";
let marks = 85;
let attendance = 80;
let isRegistered = true;

console.log("======== STUDENT GRADE EVALUATION SYSTEM ==========");
console.log("Student Name: ",studentName);
console.log("Marks: ",marks);
console.log("Attendance: ",attendance);
console.log("Registered: ",isRegistered);

console.log("\n==========IF STATEMENT=================");
if(marks>=50){
    console.log("Student has passed");
}
console.log("\n==========IF-ELSE STATEMENT=================");
if(marks>=50){console.log("Result: Passed");}
else{
    console.log("Result: Failed");
}
console.log("\n========== GRADE EVALUATION ==========");
if(marks>=90){console.log("Grade: A+");}
else  if(marks>=80){console.log("Grade: A");}
else if(marks>=70){console.log("Grade: B")}
else if(marks>=60){console.log("Grade: C");}
else if(marks>=50){console.log("Grade: D")}
else{console.log("Grade: F");}

console.log("\n========== SCHOLARSHIP ELIGIBILITY ==========");
if (isRegistered) {
    if (marks >= 85 && attendance >= 80) {
        console.log("Eligible for Scholarship");
    }
    else {
        console.log("Not Eligible: Requirements not met");
    }
}
else {
    console.log("Not Eligible: Student is not registered");
}


console.log("\n========== SWITCH STATEMENT ==========");
let grade="A";
switch(grade){
    case "A+" : console.log("Grade Description: Outstanding");
    break;
    case "A": console.log("Grade Description: Excellent");
    break;
    case "B": console.log("Grade Description: Very Good");
    break;
    case "C": console.log("Grade Description: Good");
    break;
    case "D": console.log("Grade Description: Satisfactory");
    break;
    case "F": console.log("Needs Improvement");
    break;
    default: console.log("Please insert grade according to grading scheme");
}
let result =marks>=50 ? "Passed" : "Failed";
console.log("\n========== TERNARY OPERATOR ==========");
console.log("Result: ",result);