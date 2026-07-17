
emailjs.init("pqLyleF6brqWoxBqK");




let menu = document.querySelector(".menu-icon");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
    menu.classList.toggle("move");
    navbar.classList.toggle("open-menu");
};

// close menu 

window.onscroll = () => {
     menu.classList.remove("move");
    navbar.classList.remove("open-menu");   
};

// input from date

window.onload = () => {
    let today = new Date().toISOString().split('T')[0];
    document.getElementById("start-date").value = today;
    document.getElementById("return-date").value = new Date(
       Date.now()+ 7 * 86400000 
    )
   .toISOString ()
   .split("T")[0];
}

// scroll reveal 

const animate = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration:"2500",
    delay:"400",
});

animate.reveal(".nav, .heading");
animate.reveal(".home-img img", { origin: "right" });
animate.reveal(".input-form", { origin: "bottom" });
animate.reveal(".trend-box, .rental-box, .team-box, .t-box, .newsletter",
     { interval: 100 });


    //  validation

    const form = document.getElementById("newsletter-form");
    const email = document.querySelector(".email");


    form.addEventListener("submit", function (e) {

    e.preventDefault();

      const emailValue = email.value.trim();

       if (emailValue === "") {
        alert("Please Enter Your Email");
        return;
    }
   if (!validateEmail(emailValue)) {
    alert("Please Enter a Valid Email");
    return;
  }

   emailjs.send(
     "service_t0wgs3k",
     "template_wf4foak",
    {
        user_email: emailValue,
        email: emailValue
    }
)
.then(function () {

    alert("Subscription Successful!");
    form.reset();

})
.catch(function (error) {
    console.log(error);
     console.log(error.status);
      console.log(error.text);

    alert(error.text);

});


});

function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}