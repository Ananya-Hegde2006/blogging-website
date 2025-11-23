document.addEventListener('DOMContentLoaded', () => {
    // 1. Get Elements
    const signupBtn = document.getElementById('signup-btn');
    const signinBtn = document.getElementById('signin-btn');
    const createPostBtn = document.getElementById('create-post-btn');

    const signupModal = document.getElementById('signup-modal');
    const signinModal = document.getElementById('signin-modal');
    const createPostModal = document.getElementById('create-post-modal');

    const closeBtns = document.querySelectorAll('.close-btn');
    const switchToSignupLink = document.getElementById('switch-to-signup');

    // 2. Open Modal Function
    function openModal(modal) {
        // Set display to flex so common.css centering works
        modal.style.display = 'flex';
        // Clear form validation messages on opening
        const form = modal.querySelector('form');
        if (form) {
            form.querySelectorAll('input').forEach(input => {
                input.setCustomValidity('');
            });
            form.reset(); // Clear any previous input
        }
    }

    // 3. Close Modal Function
    function closeModal(modal) {
        modal.style.display = 'none';
    }

    // 4. Event Listeners for Opening Modals
    signupBtn.addEventListener('click', () => openModal(signupModal));
    signinBtn.addEventListener('click', () => openModal(signinModal));
    createPostBtn.addEventListener('click', () => openModal(createPostModal));

    // 5. Event Listeners for Closing Modals (using the cross button)
    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.currentTarget.getAttribute('data-modal-id');
            const modalToClose = document.getElementById(modalId);
            closeModal(modalToClose);
        });
    });

    // 6. Close Modal when clicking outside of the content
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

    // 7. Modal Switch Logic (Sign In to Sign Up)
    switchToSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(signinModal);
        openModal(signupModal);
    });

    /* 8. Required Field Validation (The browser's default 'required' attribute 
       in HTML handles the 'Please fill out this field.' message upon form submission) */
    
    // To prevent the page from reloading on form submission (which is default behavior for 'submit' type)
    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        // Here you would add the actual Sign Up API logic.
        // For now, we only prevent the default action.
        // closeModal(signupModal); // Uncomment this to close the modal after "successful" submission
    });

    document.getElementById('signin-form').addEventListener('submit', (e) => {
        e.preventDefault();
        // Here you would add the actual Sign In API logic.
        // For now, we only prevent the default action.
        // closeModal(signinModal); // Uncomment this to close the modal after "successful" submission
    });
});