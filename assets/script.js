const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const contactForm = document.querySelector('.contact-form');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    // Validate Email format
    if(!emailField.value.match(emailPattern)){
      e.preventDefault();
      alert("Please enter a valid email address.");
      emailField.focus();
      return false;
    }

    // Validate message not empty
    if(messageField.value.trim() === ""){
      e.preventDefault();
      alert("Please enter your message.");
      messageField.focus();
      return false;
    }

    // Optional: Show success message (before Formspree redirects)
    alert("Thank you! Your message has been sent.");
  });
}