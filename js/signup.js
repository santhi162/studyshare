
import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import { showPopup } from "./ui.js";


const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const signupBtn = document.getElementById("signupBtn");

    // Validate password
    if (password !== confirmPassword) {

        await showPopup({
            title: "Password Mismatch",
            message: "Your passwords do not match. Please check and try again.",
            type: "error"
        });

        return;
    }

    if (!name) {
        await showPopup({
            title: "Name Required",
            message: "Please enter your full name.",
            type: "error"
        });
        return;
    }

    try {

        signupBtn.disabled = true;
        signupBtn.textContent = "Creating Account...";

        // Create Firebase Authentication account
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        const user = userCredential.user;

        // Save student's display name
        await updateProfile(user, {
            displayName: name
        });

        // Save student information in Firestore
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            name: name,
            email: email,
            role: "student",
            createdAt: serverTimestamp()
        });

        // Show success popup
        const result = await showPopup({
            title: "Account Created!",
            message: "Welcome to StudyShare! Your account has been created successfully. Please log in to continue.",
            type: "success",
            primaryText: "Go to Login"
        });

        if (result === "primary") {
            window.location.href = "login.html";
        }

    } catch (error) {

        console.error("Signup error:", error);

        let errorMessage = "Something went wrong. Please try again.";

        if (error.code === "auth/email-already-in-use") {
            errorMessage = "This email is already registered. Please log in instead.";
        } else if (error.code === "auth/invalid-email") {
            errorMessage = "Please enter a valid email address.";
        } else if (error.code === "auth/weak-password") {
            errorMessage = "Your password is too weak. Please choose a stronger password.";
        } else if (error.code === "permission-denied") {
            errorMessage = "Your account was created, but saving your profile was blocked. Please contact the administrator.";
        }

        await showPopup({
            title: "Registration Failed",
            message: errorMessage,
            type: "error",
            primaryText: "OK"
        });

    } finally {

        signupBtn.disabled = false;
        signupBtn.textContent = "Create Account";

    }

});
