var salary = 20000;
var isBCS = true;
var height = 5.5;
var car = "BMW";
if(salary >= 15000 && isBCS == true && height >= 5.6 && car == "BMW"){
    console.log("I will apply for the job");
}
else{   
     console.log("I will not apply for the job");
}

if(salary >= 15000 || isBCS == true || height >= 5.6){
    console.log("I will apply for the job");
}
else{
        console.log("I will not apply for the job");
}

if ((salary >= 15000 && isBCS == true) || (height >= 5.6 && car == "BMW")){
    console.log("I will apply for the job");
}
else{        console.log("I will not apply for the job");
}

if ((salary >= 15000 && (isBCS == true || height >= 5.6)) && car == "BMW"){
    console.log("I will apply for the job");
}
else{        console.log("I will not apply for the job");
}
