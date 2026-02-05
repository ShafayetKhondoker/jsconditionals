var age = 25;   
var isStudent = true; 
var ticketFare = 800; 

if (age < 30) {
    ticketFare = 0;
} else if (isStudent) 
    {
    ticketFare = ticketFare * 0.5; 
} 
else if (age >= 60) 
    {
    ticketFare = ticketFare * 0.85;
} 

else {
    ticketFare = 800;
}

console.log("Ticket Fare: " + ticketFare + " tk");
