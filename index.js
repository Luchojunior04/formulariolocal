const userName = document.getElementById('username');
const password = document.getElementById('password');
const email = document.getElementById('email');
const submitButton = document.getElementById('submit');


const almacenado = localStorage.getItem('userData');
if (almacenado !== null) {
    const data = JSON.parse(almacenado)
    console.log(data)
    userName.value = data.userName;
    password.value = data.password;
    email.value = data.email;
}
//  else if (passwordData !== null) {
//     password.value = JSON.parse(passwordData).password;
// } else if (emailData !== null) {
//     email.value = JSON.parse(emailData).email;
// }

function saveData() {
    const userValue = userName.value;
    const passwordValue = password.value;
    const emailValue = email.value;
    
    localStorage.setItem('userData', JSON.stringify({ 
        userName: userValue,
        password: passwordValue,
        email: emailValue,

    }));
    //localStorage.setItem('passwordData', JSON.stringify({ password: passwordValue }));
    //localStorage.setItem('emailData', JSON.stringify({ email: emailValue }));
}

submitButton.addEventListener('click', saveData);