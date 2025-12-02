let obtainedMarks = +prompt(`please enter you'r obtained marks`);
let totalMarks = +prompt(`please enter you'r total marks`);
let  percentage = (obtainedMarks / totalMarks) * 100;
if(obtainedMarks >= 900 ){
    if(percentage >= 90 && percentage <= 100){
        alert('your percentage is ' +  percentage  + '  and you are grade is A+') 
    }
 
}
else if(obtainedMarks >= 800 && obtainedMarks <= 899){
      alert('your percentage is ' +  percentage  + '  and you are grade is A') 
}
else if(obtainedMarks >= 750 && obtainedMarks <=799){
      alert('your percentage is ' +  percentage  + '  and you are grade is B+') 
}
else if(obtainedMarks >= 700 && obtainedMarks <= 749){
      alert('your percentage is ' +  percentage  + '  and you are grade is B') 
}
else if(obtainedMarks >= 600 && obtainedMarks <= 699 ){
      alert('your percentage is ' +  percentage  + '  and you are grade is C') 
}
else if(obtainedMarks >= 500 && obtainedMarks <= 599){
       alert('your percentage is ' +  percentage  + '  and you are grade is D') 
}
else if(obtainedMarks >= 430 && obtainedMarks <= 499){
       alert('your percentage is ' +  percentage  + '  and you are grade is E') 
}
else{
    alert('Sorry, your percentage is below the required level, so you have not passed. Please try again next time. Thank you')
}