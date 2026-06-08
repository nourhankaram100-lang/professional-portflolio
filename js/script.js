const links = document.querySelectorAll(".navbar-nav .nav-link");

links.forEach(link => {
    link.addEventListener("click", function () {

        links.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

function sendToWhatsApp() {
    const phoneNumber = "201101698780"; 

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const subject = document.getElementById("clientSubject").value.trim();
    const message = document.getElementById("clientMessage").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill in all fields before sending.");
        return;
    }

    const whatsappText = `*New Portfolio Message*%0A` +
                         `--------------------------%0A` +
                         `*Name:* ${encodeURIComponent(name)}%0A` +
                         `*Email:* ${encodeURIComponent(email)}%0A` +
                         `*Subject:* ${encodeURIComponent(subject)}%0A` +
                         `*Message:* ${encodeURIComponent(message)}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappText}`;
    window.open(whatsappURL, "_blank");
}


function sendToWhatsApp() {
    const phoneNumber = "201101698780"; 

    const inputs = [
        document.getElementById("clientName"),
        document.getElementById("clientEmail"),
        document.getElementById("clientSubject"),
        document.getElementById("clientMessage")
    ];

    let isValid = true;

  
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add("is-invalid"); 
            isValid = false;
        } else {
            input.classList.remove("is-invalid"); 
        }
    });
    if (!isValid) return;

    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const subject = inputs[2].value.trim();
    const message = inputs[3].value.trim();

    const whatsappText = `*New Portfolio Message*%0A` +
                         `--------------------------%0A` +
                         `*Name:* ${encodeURIComponent(name)}%0A` +
                         `*Email:* ${encodeURIComponent(email)}%0A` +
                         `*Subject:* ${encodeURIComponent(subject)}%0A` +
                         `*Message:* ${encodeURIComponent(message)}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappText}`;
    window.open(whatsappURL, "_blank");
}



