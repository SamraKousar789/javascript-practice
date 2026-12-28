/*SCENARIO:
1)developing a student academic records system. 
The program should display student records, 
calculate totals and averages, and identify students who passed or failed.
2)ATM Verification number*/

let marks = [85, 92, 67, 45, 78, 55, 96, 38];
let size=marks.length;
let sum=0;
let count=0;
let max=marks[0];
let min=marks[0];
console.log("========== STUDENT ACADEMIC RECORDS ==========");
for(let i=0; i<size; i++){
console.log("Student ",i+1,": ",marks[i]);
sum+=marks[i];
if(marks[i]>=50){count++}
if(marks[i]>max){max=marks[i];}
if(marks[i]<min){min=marks[i];}
}
console.log("\n========== STUDENT RESULTS ==========");
console.log("Total Marks: ",sum);
console.log("Passed Students: ",count);
console.log("Failed Students: ",size-count);
console.log("Average Marks: ",sum/size);
console.log("Highest Marks: ",max);
console.log("Lowest Marks: ",min);

console.log("\n========== WHILE LOOP ==========");
let num=1;
let numSum=0
while(num<=10){
    console.log(num);
    numSum+=num;
    num++;
}
console.log("Sum: ",numSum);

console.log("\n========== DO-WHILE LOOP ==========");
console.log("ATM Verification number\n");
let correctPIN = 1234;
let enteredPIN;
let attempts = 0;

do {
    enteredPIN = Number(prompt("Enter your PIN: "));

    if (enteredPIN === correctPIN) {
        console.log("Access Granted!");
    } else {
        console.log("Incorrect PIN. Try again.");
    }

    attempts++;

}while (enteredPIN !== correctPIN && attempts < 3);
if (enteredPIN !== correctPIN && attempts === 3) {
    console.log("Account Locked!");
}

console.log("========== BREAK ==========");
for(let i =1;i<=10;i++){
    if(i==6){break;}
    console.log(i);
    
}

console.log("========== CONTINUE ==========");
for(let i =1;i<=10;i++){
    if(i==5){continue;}
    console.log(i);
    
}
