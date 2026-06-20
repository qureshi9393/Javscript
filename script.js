function addToCart(){
    document.getElementById("message").innerText=
    "Product Added  To Cart!"
}
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const contactData = {
        firstName: document.getElementById("fname").value.trim(),
        lastName: document.getElementById("lname").value.trim(),
        username: document.getElementById("username").value.trim(),
        city: document.getElementById("city").value.trim(),
        state: document.getElementById("state").value,
        zip: document.getElementById("zip").value.trim()
    };

    // Get existing data (if any)
    let allContacts = JSON.parse(localStorage.getItem("contacts")) || [];

    // Add new data
    allContacts.push(contactData);

    // Save back to localStorage
    localStorage.setItem("contacts", JSON.stringify(allContacts));

    alert("Contact saved successfully!");

    form.reset();
});