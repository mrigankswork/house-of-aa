/*
    HOUSE OF AA - script.js
    Loaded at the bottom of every page, so the HTML is already there
    when this code runs.

    1. Mobile menu toggle (every page)
    2. Contact form check (only on contact.html)
*/


/* ========== 1. MOBILE MENU TOGGLE ========== */

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", function () {
    // add the class "open" if it is missing, remove it if it is there
    navLinks.classList.toggle("open");

    // change the button text so the user knows what it will do next
    if (navLinks.classList.contains("open")) {
        navToggle.textContent = "Close";
        navToggle.setAttribute("aria-expanded", "true");
    } else {
        navToggle.textContent = "Menu";
        navToggle.setAttribute("aria-expanded", "false");
    }
});


/* ========== 2. CONTACT FORM CHECK ========== */

/*
    How it works:
    The "Send inquiry" button starts as type="button", so clicking it
    does NOT send the form. On every click, we check the fields first.
    - If everything is correct, we change the button to type="submit"
      and the browser sends the form.
    - If something is wrong, the button stays type="button", nothing is
      sent, and we show a red message under the field.
*/

const sendButton = document.getElementById("send-button");

// only run this part on the page that has the form (contact.html)
if (sendButton !== null) {

    // shows a red message under a field
    function showError(input, errorId, message) {
        input.classList.add("input-error");
        document.getElementById(errorId).textContent = message;
    }

    // removes the red message from a field
    function clearError(input, errorId) {
        input.classList.remove("input-error");
        document.getElementById(errorId).textContent = "";
    }

    // returns true if the text is exactly 10 digits (0-9)
    function isTenDigits(text) {
        if (text.length !== 10) {
            return false;
        }
        for (const character of text) {
            if ("0123456789".indexOf(character) === -1) {
                return false;
            }
        }
        return true;
    }

    // returns true if the email has something@something.something
    function looksLikeEmail(text) {
        const atPosition = text.indexOf("@");
        const dotPosition = text.indexOf(".", atPosition);
        return atPosition > 0 && dotPosition > atPosition + 1 && dotPosition < text.length - 1;
    }

    sendButton.addEventListener("click", function () {
        const nameInput = document.getElementById("name");
        const phoneInput = document.getElementById("phone");
        const emailInput = document.getElementById("email");
        const propertyChoices = document.querySelectorAll(".property-choice");
        const formStatus = document.getElementById("form-status");

        let formIsValid = true;

        // 1. Name: at least 2 letters
        const nameValue = nameInput.value.trim();
        if (nameValue.length < 2) {
            showError(nameInput, "name-error", "Please enter your name.");
            formIsValid = false;
        } else {
            clearError(nameInput, "name-error");
        }

        // 2. Phone: exactly 10 digits
        const phoneValue = phoneInput.value.trim();
        if (isTenDigits(phoneValue) === false) {
            showError(phoneInput, "phone-error", "Please enter a 10-digit mobile number, digits only.");
            formIsValid = false;
        } else {
            clearError(phoneInput, "phone-error");
        }

        // 3. Email: must look like name@site.com
        const emailValue = emailInput.value.trim();
        if (looksLikeEmail(emailValue) === false) {
            showError(emailInput, "email-error", "Please enter a valid email, like name@gmail.com.");
            formIsValid = false;
        } else {
            clearError(emailInput, "email-error");
        }

        // 4. Property type: one radio button must be chosen
        let propertyChosen = false;
        for (const choice of propertyChoices) {
            if (choice.checked) {
                propertyChosen = true;
            }
        }
        const propertyError = document.getElementById("property-error");
        if (propertyChosen === false) {
            propertyError.textContent = "Please choose a property type.";
            formIsValid = false;
        } else {
            propertyError.textContent = "";
        }

        // 5. Decide: send the form or not
        if (formIsValid) {
            sendButton.setAttribute("type", "submit");
            // template literal: ${} puts the name inside the text
            formStatus.textContent = `Thank you, ${nameValue}! Sending your inquiry...`;
        } else {
            sendButton.setAttribute("type", "button");
            formStatus.textContent = "Please fix the fields marked in red.";
        }
    });
}
