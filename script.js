// Get references to HTML elements
const submitButton = document.getElementById("submitButton");
const customers = [];
const title = document.getElementById("title");

console.log(submitButton);

/*
    Event Listener:
    Wait for the user to click the
    "Submit" button.
*/
submitButton.addEventListener("click", function () {
    console.log("submit");

    const customer = {
        fname: document.getElementById("fname").value,
        lname: document.getElementById("lname").value,
        email: document.getElementById("email").value,
        pword: document.getElementById("pword").value,
        breakfast: document.getElementById("breakfast").value,
        burger: document.getElementById("burger").value,
        side: document.getElementById("side").value,
        drink: document.getElementById("drink").value
    };
    customers.push(customer);

    document.getElementById("form1").reset();
    document.getElementById("form2").reset();

    console.clear();
    console.log("Customer Accounts: ", customers);

    title.textContent = "You Have Created an Account!";
});