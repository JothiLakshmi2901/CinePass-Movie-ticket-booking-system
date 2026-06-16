function sendOtp() {
    const mobile = document.getElementById("mobile").value;

    if(mobile.length !== 10){
        alert("Enter Valid Mobile Number");
        return;
    }

    alert("OTP Sent : 1234");
    document.getElementById("otpSection").classList.remove("hidden");
}

function verifyOtp(){
    const otp = document.getElementById("otp").value;

    if(otp === "1234"){
        localStorage.setItem("userLoggedIn", "true");
        alert("Login Successful");

        // SMART REDIRECTION EVALUATION LAYER
        const cachedShowId = localStorage.getItem("redirectShowIdCache");

        if (cachedShowId) {
            // If they came from clicking a movie card, send them back to THAT show's seat layout!
            localStorage.removeItem("redirectShowIdCache"); // Clear temp memory cache instantly
            window.location.href = `booking.html?showId=${cachedShowId}`;
        } else {
            // Otherwise, route them to the default screen fallback path layout mapping bounds
            window.location.href = "index.html";
        }
    }
    else {
        alert("Invalid OTP");
    }
}