//Script to toggle between login and signup form

    let login = document.getElementById('login');
    let signup = document.getElementById('signup');
    let login_btn = document.getElementById('login-btn');
    let signup_btn = document.getElementById('signup-btn');

    let login_form = document.getElementById('login-form');
    let signup_form = document.getElementById('signup-form');

    function showLoginForm(){
        login_form.style.display ='flex';
        signup_form.style.display = 'none';
        login.classList.add('main-tabactive');
        signup.classList.remove('main-tabactive');
    }
    function showSignupForm(){
        login_form.style.display ='none';
        signup_form.style.display = 'flex';
        login.classList.remove('main-tabactive');
        signup.classList.add('main-tabactive');
    }

    signup.addEventListener('click',showSignupForm);
    signup_btn.addEventListener('click',showSignupForm);
    
    login.addEventListener('click',showLoginForm);
    login_btn.addEventListener('click',showLoginForm);