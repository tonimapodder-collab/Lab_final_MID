let passwordAttempt = 0;
 
document.getElementById("regForm").addEventListener("submit", function (e) {
 
    e.preventDefault();
 
    document.getElementById("fnameError").innerHTML = "";
    document.getElementById("lnameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";
    document.getElementById("interestError").innerHTML = "";
    document.getElementById("departmentError").innerHTML = "";
    document.getElementById("aboutError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";
 
    let valid = true;
 
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let department = document.getElementById("department").value;
    let about = document.getElementById("about").value.trim();
 
    let namePattern = /^[A-Za-z]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
    if (fname == "") {
        document.getElementById("fnameError").innerHTML = "First Name is required";
        valid = false;
    } else if (!namePattern.test(fname)) {
        document.getElementById("fnameError").innerHTML = "Alphabets only";
        valid = false;
    }
 
    if (lname == "") {
        document.getElementById("lnameError").innerHTML = "Last Name is required";
        valid = false;
    } else if (!namePattern.test(lname)) {
        document.getElementById("lnameError").innerHTML = "Alphabets only";
        valid = false;
    }
 
    if (email == "") {
        document.getElementById("emailError").innerHTML = "Email is required";
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Invalid Email";
        valid = false;
    }
 
    if (password == "") {
        passwordAttempt++;
        document.getElementById("passwordError").innerHTML = "Password is required";
        valid = false;
 
        if (passwordAttempt >= 3) {
            document.getElementById("password").disabled = true;
            document.querySelector("button").disabled = true;
            document.getElementById("passwordError").innerHTML = "Maximum 3 attempts reached";
        }
    }
 
    let gender = document.querySelector('input[name="gender"]:checked');
 
    if (gender == null) {
        document.getElementById("genderError").innerHTML = "Select a gender";
        valid = false;
    }
 
    let interests = document.querySelectorAll(".interest:checked");
 
    if (interests.length == 0) {
        document.getElementById("interestError").innerHTML = "Select at least one interest";
        valid = false;
    }
 
    if (department == "") {
        document.getElementById("departmentError").innerHTML = "Select a department";
        valid = false;
    }
 
    if (about.length < 20) {
        document.getElementById("aboutError").innerHTML = "Minimum 20 characters required";
        valid = false;
    }
 
    if (valid) {
        document.getElementById("successMessage").innerHTML =
        "Registration Successful! Thank you for registering.";
    }
 
});
 