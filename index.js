const userName = document.getElementById('username');
const password = document.getElementById('password');
const email = document.getElementById('email');
const submitButton = document.getElementById('submit');


const almacenado = localStorage.getItem('userData');
const passwordData = localStorage.getItem('passwordData');
const emailData = localStorage.getItem('emailData');
if (almacenado !== null) {
    userName.value = JSON.parse(almacenado).userName;
} else if (passwordData !== null) {
    password.value = JSON.parse(passwordData).password;
} else if (emailData !== null) {
    email.value = JSON.parse(emailData).email;
}

function saveData() {
    const userValue = userName.value;
    const passwordValue = password.value;
    const emailValue = email.value;
    
    localStorage.setItem('userData', JSON.stringify({ userName: userValue }));
    localStorage.setItem('passwordData', JSON.stringify({ password: passwordValue }));
    localStorage.setItem('emailData', JSON.stringify({ email: emailValue }));
}

submitButton.addEventListener('click', saveData);