var height = 1.75; 
var weight = 70; 

var bmi = weight / (height * height);
console.log("Your BMI is: " + bmi.toFixed(2));

if (bmi < 18.5) {
    console.log("You are underweight.");
}
else if (bmi >= 18.5 && bmi < 25) {
    console.log("You have a normal weight.");
}
else if (bmi >= 25 && bmi < 30) {
    console.log("You are overweight.");
}
else {
    console.log("You are obese.");
}   