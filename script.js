document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let uname = document.getElementById("uname").value.trim();
    let password = document.getElementById("password").value.trim();
    let age = document.getElementById("age").value.trim();
    let genderSelected = document.querySelector('input[name="gender"]:checked');
    let eduSelected = document.querySelectorAll('input[name="edu"]:checked');
    let country = document.getElementById("country").value;

    if (uname === "") {
        alert("Username is required");
        return;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters");
        return;
    }

    if (isNaN(age) || age <= 15) {
        alert("Age must be a number greater than 15");
        return;
    }

    if (!genderSelected) {
        alert("Please select your gender");
        return;
    }

    if (eduSelected.length === 0) {
        alert("Please select at least one educational qualification");
        return;
    }

    if (country === "") {
        alert("Please select your country");
        return;
    }

    alert("Form submitted successfully!");
});

let lastChecked = null;
document.querySelectorAll('input[name="gender"]').forEach(radio => {
    radio.addEventListener('click', function() {
        if (this === lastChecked) {
            this.checked = false;
            lastChecked = null;
        } else {
            lastChecked = this;
        }
    });
});
