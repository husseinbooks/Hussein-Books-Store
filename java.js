function buyBook() {
    alert("😂🦊مبروك سنقر سرق فلوسك🦊😂");
}


// Registration Process

document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullname = document.getElementById("fullname").value;

            // Save user information in the browser
            localStorage.setItem("username", fullname);
            localStorage.setItem("loggedIn", "true");

            // Go to success page
            window.location.href = "success.html";

        });
    }

    // Display logged-in user
    const greeting = document.getElementById("userGreeting");

    if (greeting && localStorage.getItem("loggedIn") === "true") {
        greeting.textContent =
            "Welcome, " + localStorage.getItem("username");
    }

});
