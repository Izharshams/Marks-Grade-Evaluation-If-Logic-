let obtainedMarks = +prompt("Please enter your obtained marks");
let totalMarks = +prompt("Please enter your total marks");

// Calculate percentage
let percentage = (obtainedMarks / totalMarks) * 100;

if(percentage > 100 || percentage < 0){
      alert("invaild percentage")
}

else if (percentage >= 90 && percentage <= 100 ) {
    alert(`Your percentage is ${percentage}% and your grade is A+`);
}
else if (percentage >= 80) {
    alert(`Your percentage is ${percentage}% and your grade is A`);
}
else if (percentage >= 75) {
    alert(`Your percentage is ${percentage}% and your grade is B+`);
}
else if (percentage >= 70) {
    alert(`Your percentage is ${percentage}% and your grade is B`);
}
else if (percentage >= 60) {
    alert(`Your percentage is ${percentage}% and your grade is C`);
}
else if (percentage >= 50) {
    alert(`Your percentage is ${percentage}% and your grade is D`);
}
else if (percentage >= 40) {
    alert(`Your percentage is ${percentage}% and your grade is E`);
}
else {
    alert(`Your percentage is ${percentage}%. Sorry, you have failed.`);
}
