
import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { showPopup } from "./ui.js";


const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const loginBtn = document.getElementById("loginBtn");

    try {

        loginBtn.disabled = true;
        loginBtn.textContent = "Logging in...";

        // Verify student credentials
        await signInWithEmailAndPassword(auth, email, password);

        // Successful login
        const result = await showPopup({
            title: "Login Successful!",
            message: "Welcome back to StudyShare. You are now logged in.",
            type: "success",
            primaryText: "Go to Dashboard"
        });

        if (result === "primary") {
            window.location.href = "dashboard.html";
        }

    } catch (error) {

        console.error("Login error:", error);

        if (error.code === "auth/user-not-found") {

            const result = await showPopup({
                title: "Account Not Found",
                message: "You haven't registered with StudyShare yet. Please create an account to continue.",
                type: "info",
                primaryText: "Create Account",
                secondaryText: "Try Again"
            });

            if (result === "primary") {
                window.location.href = "signup.html";
            }

        } else if (
            error.code === "auth/invalid-credential"
        ) {

            // Firebase may use this code for either an
            // unregistered email or an incorrect password.
            const result = await showPopup({
                title: "Unable to Log In",
                message: "Your email or password may be incorrect. If you haven't registered yet, create a new account.",
                type: "error",
                primaryText: "Create Account",
                secondaryText: "Try Again"
            });

            if (result === "primary") {
                window.location.href = "signup.html";
            }

        } else if (error.code === "auth/wrong-password") {

            await showPopup({
                title: "Incorrect Password",
                message: "Please check your password and try again.",
                type: "error"
            });

        } else {

            await showPopup({
                title: "Login Failed",
                message: "Something went wrong. Please check your connection and try again.",
                type: "error"
            });

        }

    } finally {

        loginBtn.disabled = false;
        loginBtn.textContent = "Login";

    }

});
