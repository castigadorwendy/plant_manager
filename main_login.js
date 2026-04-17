$(document).ready(function() {
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        
        let inputUser = $('input[name="username"]').val();
        let inputPass = $('input[name="password"]').val();

        // Search our "database" for the user
        let userMatch = DB.users.find(u => u.username === inputUser && u.password === inputPass);

        if (userMatch) {
            // Save user info to LocalStorage (like a session)
            localStorage.setItem('currentUser', JSON.stringify(userMatch));
            window.location.href = "dashboard.php";
        } else {
            $('#errorMsg').text("Invalid Username or Password!");
        }
    });
});