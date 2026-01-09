// burger bar
let burgerMenu = document.getElementById('burger-menu');
let overlay = document.querySelector('nav');
let sect1 = document.querySelector('.sect_1_link');
let sect2 = document.querySelector('.sect_2_link');
let sect3 = document.querySelector('.sect_3_link');
let footer1 = document.querySelector('.footer1_link');

function burger() {
  burgerMenu.classList.toggle("close");
  overlay.classList.toggle('nav');
  overlay.classList.toggle('none');
  overlay.classList.toggle("overlay");    
}

burgerMenu.addEventListener('click', burger);

sect1.addEventListener('click', burger);
sect2.addEventListener('click', burger);
sect3.addEventListener('click', burger);
footer1.addEventListener('click', burger);

// second section. getting city from select and fetchin info using API

const select = document.getElementById('city');

let city;
select.addEventListener("change", function () {
  city = this.value;
  console.log("Value:", city);
  fetch(`http://api.weatherapi.com/v1/forecast.json?key=3551ac1a3d544ed0965105528260701&q=${city}&days=1&aqi=no&alerts=no`)  
  .then(res => res.json())
  .then((data) => {
    const morning = data['forecast']['forecastday'][0]['hour'][7];
    const afternoon = data['forecast']['forecastday'][0]['hour'][14];
    const evening = data['forecast']['forecastday'][0]['hour'][20];
    document.querySelector('.temp-span.mor').textContent = morning['temp_c'];    
    document.querySelector('.feel-span.mor').textContent = morning['feelslike_c'];
    document.querySelector('.wind-span.mor').textContent = morning['wind_kph'];
    document.querySelector('.hum-span.mor').textContent = morning['humidity'];

    document.querySelector('.temp-span.aft').textContent = afternoon['temp_c'];    
    document.querySelector('.feel-span.aft').textContent = afternoon['feelslike_c'];
    document.querySelector('.wind-span.aft').textContent = afternoon['wind_kph'];
    document.querySelector('.hum-span.aft').textContent = afternoon['humidity'];

    document.querySelector('.temp-span.evn').textContent = evening['temp_c'];    
    document.querySelector('.feel-span.evn').textContent = evening['feelslike_c'];
    document.querySelector('.wind-span.evn').textContent = evening['wind_kph'];
    document.querySelector('.hum-span.evn').textContent = evening['humidity'];})
    

  .catch(err => console.error(err));})


//section 3 form validation 
//Assigning DOM elements to variables
const form = document.getElementById('form');
const username = document.getElementById('username');
const surname = document.getElementById('surname');
const email = document.getElementById('email');
const container = document.querySelector('.container');


//Listen for for submission
form.addEventListener('submit', (e) => {  
//prevent default loading when form is submitted
    e.preventDefault();

  // Get values of form fields and assign to new variables
    const usernameValue = username.value;
    const surnameValue = surname.value;
    const emailValue = email.value;
  
  //conditional statements to check if form value is valid ..... 
  // If form value is not valid an error function is triggered but if it is valid a success function is triggered

    if (usernameValue === '') {
        errorMessage(username, "Username is empty");
    } else {
        successMessage(username);
    }

    if (surnameValue === '') {
        errorMessage(surname, "Surname is empty");
    } else {
        successMessage(surname);
    }

    if (emailValue === '') {
        errorMessage(email, "Email is empty");
    } else if (!validateEmail(emailValue)) {
        errorMessage(email, "Email is invalid");
    } else {
        successMessage(email);
    }


// conditional statement to check if all values are valid so the bubbles can appear
    if (username.parentElement.classList.contains('success') &&
      email.parentElement.classList.contains('success') && surname.parentElement.classList.contains('success')
      ) {

        container.classList.add('complete');
        // animateCircles.classList.add('complete');

    }
});


// function to be triggered if form valu is not valid. This function simply adds the error CSS class and removes that of success if it exists

function errorMessage(value, message) {
    const formControl = value.parentElement;

    if (formControl.classList.contains('success')) {
        formControl.classList.remove('success');
        formControl.classList.add('error');
    } else {
        formControl.classList.add('error');
    }
    formControl.querySelector('.errorMessage').textContent = message;


}

// function to be triggered if form valu is valid. This function simply adds the success CSS class and removes that of error if it exists

function successMessage(value) {
    const formControl = value.parentElement;

    if (formControl.classList.contains('error')) {
        formControl.classList.remove('error');
        formControl.classList.add('success');
    } else {
        formControl.classList.add('success');
    }
}

//This is a simple function to validate the email 

function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}


const acceptBtn = document.getElementById('accept');
const rejectBtn = document.getElementById('reject');
const cookieDiv = document.getElementById('cookie-outer');

if (!localStorage.getItem("cookieConsent")) {
    cookieDiv.style.display = "block";
}

acceptBtn.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.setItem("cookieConsent", "accepted");
    cookieDiv.style.display = "none";
})
rejectBtn.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.setItem("cookieConsent", "rejected");
    cookieDiv.style.display = "none";
})