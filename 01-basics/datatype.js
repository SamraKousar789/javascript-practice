//SCENARIO: Student registration system which store different student information with its type
// Task 02: Student Data Type Analyzer
// Concepts: String, Number, Boolean, Undefined,
// Null, Object, Array, typeof, Array.isArray()
const studentName ="SK";
let age = 21;	
let cgpa= 3.88;
let isEnrolled = true;
let graduationYear= null;
let scholarship;
let subjects=["DSA", "DBMS", "OS"];
const student={name: "SK", age: 21};
console.log("========== STUDENT DATA TYPE ANALYZER ==========");
console.log("Student Name: ",studentName,"\nType: ",typeof(studentName));
console.log("Age: ",age,"\nType: ",typeof(age));
console.log("CGPA: ",cgpa,"\nType: ",typeof(cgpa));
console.log("Graduation Year: ",graduationYear,"\nType: ",typeof(graduationYear));
console.log("Is Enrolled: ",isEnrolled,"\nType: ",typeof(isEnrolled));
console.log("Scholarship: ",scholarship,"\nType: ",typeof(scholarship));
console.log("Student: ",student,"\nType: ",typeof(student));
console.log("Is Subjects an Array: ",Array.isArray(subjects));