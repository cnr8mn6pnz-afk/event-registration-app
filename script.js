document.addEventListener('DOMContentLoaded', () => {
    
    // Select elements
    const form = document.getElementById('registrationForm');
    const messageDiv = document.getElementById('message');
    
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const ageInput = document.getElementById('age');
    const technologyInput = document.getElementById('technology');
    const termsInput = document.getElementById('terms');

    const fullNameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const ageError = document.getElementById('ageError');
    const technologyError = document.getElementById('technologyError');
    const termsError = document.getElementById('termsError');

    form.addEventListener('submit', function(event) {
        // Prevent default page reload on submit
        event.preventDefault();
        
        // Wipe clean any previous form alerts
        resetErrors();
        
        // Grab and trim strings; cast age to a true number type
        const fullNameValue = fullNameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const ageValue = Number(ageInput.value.trim());
        const technologyValue = technologyInput.value;
        const termsChecked = termsInput.checked;

        let isFormValid = true;

        // 1. Full name tracking validation
        if (fullNameValue === "") {
            showError(fullNameInput, fullNameError, "Full name is required.");
            isFormValid = false;
        } else {
            showSuccess(fullNameInput, fullNameError);
        }

        // 2. Email structural evaluation
        if (emailValue === "") {
            showError(emailInput, emailError, "Email is required.");
            isFormValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
            showError(emailInput, emailError, "Email is invalid.");
            isFormValid = false;
        } else {
            showSuccess(emailInput, emailError);
        }

        // 3. Age criteria verification (Must be number, >0, >=18)
        if (ageInput.value.trim() === "") {
            showError(ageInput, ageError, "Age is required.");
            isFormValid = false;
        } else if (isNaN(ageValue)) {
            showError(ageInput, ageError, "Age must be a number.");
            isFormValid = false;
        } else if (ageValue <= 0) {
            showError(ageInput, ageError, "Age must be greater than 0.");
            isFormValid = false;
        } else if (ageValue < 18) {
            showError(ageInput, ageError, "Age must be at least 18.");
            isFormValid = false;
        } else {
            showSuccess(ageInput, ageError);
        }

        // 4. Dropdown option selection enforcement
        if (technologyValue === "") {
            showError(technologyInput, technologyError, "Technology is selected.");
            isFormValid = false;
        } else {
            showSuccess(technologyInput, technologyError);
        }

        // 5. Checkbox toggle checking
        if (!termsChecked) {
            showError(termsInput, termsError, "You must accept the terms.");
            isFormValid = false;
        } else {
            showSuccess(termsInput, termsError);
        }

        // Output results to user interface panel
        if (isFormValid) {
            messageDiv.className = 'message success';
            const selectedTechText = technologyInput.options[technologyInput.selectedIndex].text;
            
            // Displays accurate personalized registration data directly in the green alert block
            messageDiv.textContent = `${fullNameValue} has been registered for the event. Technology: ${selectedTechText}, Age: ${ageValue}`;
            
            // Clears form fields cleanly post-success
            form.reset();
            
            // Clears green/red borders safely without erasing our success banner
            removeValidationBorders();
        } else {
            messageDiv.className = 'message error';
            messageDiv.textContent = 'Please fill out all required fields correctly.';
        }
    });

    function showError(inputElement, errorElement, errorMessage) {
        inputElement.classList.add('error');
        inputElement.classList.remove('success');
        errorElement.textContent = errorMessage;
    }

    function showSuccess(inputElement, errorElement) {
        inputElement.classList.add('success');
        inputElement.classList.remove('error');
        errorElement.textContent = '';
    }

    function resetErrors() {
        messageDiv.className = 'message';
        messageDiv.textContent = '';
        removeValidationBorders();
        fullNameError.textContent = '';
        emailError.textContent = '';
        ageError.textContent = '';
        technologyError.textContent = '';
        termsError.textContent = '';
    }

    function removeValidationBorders() {
        const fields = [fullNameInput, emailInput, ageInput, technologyInput, termsInput];
        fields.forEach(field => field.classList.remove('error', 'success'));
    }
});