// Declare variables
let vip = false;      // boolean
let age = 17;         // number

// Button event
document.getElementById("enterBtn").addEventListener("click", function () {

    // Reassign values from HTML input elements
    age = Number(document.getElementById("ageInput").value);
    vip = document.getElementById("vipCheckbox").checked;

    // VIP check FIRST
    if (vip === true) {
        alert("Welcome in my best VIP customer :)");
        return; // Skip age check
    }

    // Age check
    let isAdult = age >= 18;

    if (isAdult) {
        alert("Access granted");
    } else {
        alert("Access denied");
    }
});
