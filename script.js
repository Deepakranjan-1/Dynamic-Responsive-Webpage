// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- 4. DYNAMIC TO-DO LIST ---
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }

        // Create list item
        const li = document.createElement('li');
        li.textContent = taskText;
        
        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        
        // Add event listener to delete button
        deleteBtn.addEventListener('click', () => {
            taskList.removeChild(li);
        });

        // Append delete button to list item, and list item to list
        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        // Clear the input field
        taskInput.value = '';
    }

    addTaskBtn.addEventListener('click', addTask);
    // Allow adding tasks by pressing Enter key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // --- 4. DYNAMIC IMAGE GALLERY ---
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.thumbnail');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            // Set the main image src to the clicked thumbnail's src
            // A simple trick to get the higher resolution image URL from picsum photos
            mainImage.src = thumbnail.src.replace('/150/100', '/600/400');

            // Update the active class
            document.querySelector('.thumbnail.active').classList.remove('active');
            thumbnail.classList.add('active');
        });
    });

    // --- 2. JAVASCRIPT FORM VALIDATION ---
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const successMessage = document.getElementById('success-message');

    contactForm.addEventListener('submit', (event) => {
        // Prevent the default form submission behavior
        event.preventDefault();

        // Reset previous errors
        let isValid = true;
        nameError.textContent = '';
        nameError.style.display = 'none';
        emailError.textContent = '';
        emailError.style.display = 'none';
        successMessage.textContent = '';

        // Validate Name: Check if it's empty
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            nameError.style.display = 'block';
            isValid = false;
        }

        // Validate Email: Check for format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required.';
            emailError.style.display = 'block';
            isValid = false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            emailError.style.display = 'block';
            isValid = false;
        }
        
        // If form is valid, show success message
        if (isValid) {
            successMessage.textContent = 'Thank you! Your message has been sent successfully.';
            contactForm.reset(); // Clear the form fields
            
            // Optional: Hide success message after a few seconds
            setTimeout(() => {
                successMessage.textContent = '';
            }, 5000);
        }
    });
});