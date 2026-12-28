//SCENARIO:developing a student result calculator using JS operators(arithematic,comparison,logical)
const studentName= "SK";
let marksObtained= 425;
let totalMarks= 500;
let attendance= 85;
let isRegistered= true;

console.log("========== STUDENT ACADEMIC PERFORMANCE CALCULATOR ==========");
 console.log("Name: ",studentName);
 console.log("Marks Obtained",marksObtained);
 console.log("Total Marks",totalMarks);
 console.log("Attendence: ",attendance,"%");
 console.log("Is Registered: ",isRegistered);

 let percentage= (marksObtained/totalMarks)*100;
let targetMarks = totalMarks * 0.90;
let marksNeeded = targetMarks - marksObtained;
let averge_marks=marksObtained/5;
let bonus_marks=5;
console.log("\n========== ARITHMETIC OPERATIONS ==========");
console.log("Percentage: ",percentage);
console.log("Marks needed to reach 90%: ",marksNeeded);
console.log("Bonus marks after adding: ",marksObtained+bonus_marks);
console.log("Average marks per subject: ",averge_marks);

console.log("\n========= COMPARISON OPERATORS ==========");
console.log("Percentage >=85: ",percentage>=85);
console.log("Attendence >=75: ",attendance>=75);
console.log("Marks == 425: ",marksObtained==425);
console.log("Marks === 425: ",marksObtained===425);

console.log("\n========== LOGICAL OPERATORS ==========");
console.log("Registered AND attendance >= 75: ",isRegistered&&attendance>=75);
console.log("Percentage >= 90 OR attendance >= 90: ",percentage>=90||attendance>=90);
console.log("NOT Registered: ",!isRegistered);

console.log("\n========== INCREMENT AND ASSIGNMENT OPERATORS ==========");
console.log("Marks after += 5: ",marksObtained+=5);
console.log("Attendance after ++: ",++attendance);
console.log("Marks after -= 2: ",marksObtained-=2);
console.log("Marks after *= 2: ",marksObtained*=2);


 