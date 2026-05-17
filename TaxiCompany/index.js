


document.getElementById("bookingForm")
.addEventListener("submit", function(e){

e.preventDefault();

let distance = document.getElementById("distance").value;
let carType = document.getElementById("carType").value;

let basePrice = 2;
let price = basePrice + (distance * carType);

document.getElementById("priceResult")
.innerText = "Estimated Price: $" + price.toFixed(2);

});