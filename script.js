document.addEventListener('DOMContentLoaded', () => {
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    const calculateBtn = document.querySelector('.calculate-btn');

    const resultYears = document.getElementById('result-years');
    const resultMonths = document.getElementById('result-months');
    const resultDays = document.getElementById('result-days');

    const dayError = document.getElementById('day-error');
    const monthError = document.getElementById('month-error');
    const yearError = document.getElementById('year-error');

    function isValidDay(day, month, year) {
        const date = new Date(year, month - 1, day); // month is 0-indexed in JS Date
        return date.getMonth() === month - 1 && date.getDate() === day;
    }

    function validateInput(input, errorElement, type) {
        let isValid = true;
        const value = parseInt(input.value);
        const parentGroup = input.closest('.input-group');

        errorElement.textContent = ''; // Clear previous errors
        parentGroup.classList.remove('error'); // Remove error class

        if (input.value.trim() === '') {
            errorElement.textContent = 'This field is required';
            isValid = false;
        } else if (isNaN(value)) {
            errorElement.textContent = 'Invalid input';
            isValid = false;
        } else if (type === 'day') {
            if (value < 1 || value > 31) {
                errorElement.textContent = 'Must be a valid day';
                isValid = false;
            }
        } else if (type === 'month') {
            if (value < 1 || value > 12) {
                errorElement.textContent = 'Must be a valid month';
                isValid = false;
            }
        } else if (type === 'year') {
            const currentYear = new Date().getFullYear();
            if (value < 1800 || value > 2025) { // Updated max year to 2025 as per instruction
                errorElement.textContent = 'Must be between 1800 and 2025';
                isValid = false;
            } else if (value > currentYear) {
                errorElement.textContent = 'Must be in the past';
                isValid = false;
            }
        }

        if (!isValid) {
            parentGroup.classList.add('error');
        }
        return isValid;
    }

    function calculateAge() {
        // Clear previous results
        resultYears.textContent = '--';
        resultMonths.textContent = '--';
        resultDays.textContent = '--';

        const isDayValid = validateInput(dayInput, dayError, 'day');
        const isMonthValid = validateInput(monthInput, monthError, 'month');
        const isYearValid = validateInput(yearInput, yearError, 'year');

        // Check for specific date validity (e.g., Feb 30th)
        let isDateGloballyValid = true;
        if (isDayValid && isMonthValid && isYearValid) {
            const day = parseInt(dayInput.value);
            const month = parseInt(monthInput.value);
            const year = parseInt(yearInput.value);

            if (!isValidDay(day, month, year)) {
                dayError.textContent = 'Must be a valid date';
                dayInput.closest('.input-group').classList.add('error');
                isDateGloballyValid = false;
            }

            const birthDate = new Date(year, month - 1, day);
            const currentDate = new Date();

            if (birthDate > currentDate) {
                yearError.textContent = 'Must be in the past';
                yearInput.closest('.input-group').classList.add('error');
                isDateGloballyValid = false;
            }
        } else {
            isDateGloballyValid = false;
        }


        if (!isDayValid || !isMonthValid || !isYearValid || !isDateGloballyValid) {
            return; // Stop if any validation fails
        }

        const birthDay = parseInt(dayInput.value);
        const birthMonth = parseInt(monthInput.value);
        const birthYear = parseInt(yearInput.value);

        const birthDate = new Date(birthYear, birthMonth - 1, birthDay); // Month is 0-indexed

        const today = new Date();

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // Adjust for negative days or months
        if (days < 0) {
            months--;
            // Get number of days in the previous month of the birth date
            const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
            days += prevMonthLastDay;
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        // Display results
        resultYears.textContent = years;
        resultMonths.textContent = months;
        resultDays.textContent = days;
    }

    calculateBtn.addEventListener('click', calculateAge);

    // Optional: Add event listeners to input fields for real-time validation feedback
    dayInput.addEventListener('input', () => validateInput(dayInput, dayError, 'day'));
    monthInput.addEventListener('input', () => validateInput(monthInput, monthError, 'month'));
    yearInput.addEventListener('input', () => validateInput(yearInput, yearError, 'year'));
});