let countEl = document.getElementById("count-el"); // This object represents the counter value in the application
let saveEl = document.getElementById("save-el"); // This object represents all the previous entries saved

// Sets initial number of passangers to 0
let count = 0; 

/*
    This function increments the value of number of passengers avaliable
*/
function increment() {

    // Adds one unit to the total count of passengers.
    count = count + 1;

    // Assigns number of passengers to the count element
    countEl.innerText = count;

    //Logs event to console
    console.log("The increment button was clicked");
}

/*
    This function saves the number of passengers
*/
function save() {
    // Adds saved entry to the web page
    saveEl.innerText = saveEl.innerText + " - " + count

    // Reset value to zero
    saveEl.innerText = 0
    count = 0

    // Logs the number of current passengers on the system to the console
    console.log("Number of passengers: " + count);
}