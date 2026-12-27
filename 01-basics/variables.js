//SCENARIO: develop student information system which display student academic informationusing JS variable
const studentName="SK";
let age=21;
const universityName="VU";
let currentSemester=6;
let CGPA=3.88;
let isEnrolled=true;
const program="BSCS";

console.log("==========Student Profile===========");
console.logig("Name: ",studentName);
console.log("Age: ",age);
console.log("University: ",universityName);
console.log("Degree: ",program);
console.log("Semester: ",currentSemester);
console.log("CGPA: ",CGPA);
console.log("Currently Enrolled: ",isEnrolled);

isEnrolled=false;
let currentAge=age+1;
let semester=currentSemester+2;
CGPA=3.92;

console.log("===========Student profile after 1 years===============");
console.log("Name: ",studentName);
console.log("Age: ",currentAge);
console.log("University: ",universityName);
console.log("Degree: ",program);
console.log("Semester: ",semester);
console.log("CGPA: ",CGPA);
console.log("Currently Enrolled: ",isEnrolled);
