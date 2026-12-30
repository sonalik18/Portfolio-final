// HTML/CSS progress circular bar
let htmlProgress = document.querySelector(".html-css"),
    htmlValue = document.querySelector(".html-progress");

// HTML/CSS
let htmlStartValue = 0,
    htmlEndValue = 95,
    htmlSpeed = 30;

let progresshtml = setInterval(() => {
    htmlStartValue++;
    htmlValue.textContent = `${htmlStartValue}%`;
    htmlProgress.style.background = `conic-gradient(#fca61f ${htmlStartValue * 3.6}deg, #ededed 0deg)`;

    if (htmlStartValue == htmlEndValue) {
        clearInterval(progresshtml);
    }
}, htmlSpeed);

// JavaScript progress circular bar
let javascriptProgress = document.querySelector(".javascript"),
    javascriptValue = document.querySelector(".javascript-progress");

// JavaScript/React
let javascriptStartValue = 0,
    javascriptEndValue = 85,
    jsSpeed = 30;

let progressjs = setInterval(() => {
    javascriptStartValue++;
    javascriptValue.textContent = `${javascriptStartValue}%`;
    javascriptProgress.style.background = `conic-gradient(#7d2ae8 ${javascriptStartValue * 3.6}deg, #ededed 0deg)`;

    if (javascriptStartValue == javascriptEndValue) {
        clearInterval(progressjs);
    }
}, jsSpeed);

// PHP progress circular bar
let phpProgress = document.querySelector(".php"),
    phpValue = document.querySelector(".php-progress");

let phpStartValue = 0,
    phpEndValue = 80,
    phpSpeed = 30;

let progressphp = setInterval(() => {
    phpStartValue++;
    phpValue.textContent = `${phpStartValue}%`;
    phpProgress.style.background = `conic-gradient(#20c997 ${phpStartValue * 3.6}deg, #ededed 0deg)`;

    if (phpStartValue == phpEndValue) {
        clearInterval(progressphp);
    }
}, phpSpeed);

// ReactJS progress circular bar
let reactProgress = document.querySelector(".reactjs"),
    reactValue = document.querySelector(".reactjs-progress");

// Flutter & Dart
let reactStartValue = 0,
    reactEndValue = 50,
    reactSpeed = 30;

let progressreact = setInterval(() => {
    reactStartValue++;
    reactValue.textContent = `${reactStartValue}%`;
    reactProgress.style.background = `conic-gradient(#3f396d ${reactStartValue * 3.6}deg, #ededed 0deg)`;

    if (reactStartValue == reactEndValue) {
        clearInterval(progressreact);
    }
}, reactSpeed);

// // Filter using JavaScript
// $(document).ready(function () {
//     $(".filter-item").click(function () {
//         const value = $(this).attr("data-filter");
//         if (value == "all") {
//             $(".post").show("1000");
//         } else {
//             $(".post")
//                 .not("." + value)
//                 .hide("1000");
//             $(".post")
//                 .filter("." + value)
//                 .show("1000");
//         }
//     });
// });


// Portfolio Filter
$(document).ready(function () {

    $(".filter-item").click(function () {

        $(".filter-item").removeClass("active");
        $(this).addClass("active");

        let value = $(this).attr("data-filter");

        if (value === "all") {

            $(".post").fadeIn(300);

        } else {

            $(".post").hide();

            $(".post." + value).fadeIn(300);

        }

    });

});


// JavaScript for sticky navbar
document.addEventListener("DOMContentLoaded", function () {
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            document.getElementById('navbar-top').classList.add('fixed-top');
            // Add padding top to show content behind navbar
            navbar_height = document.querySelector('.navbar').offsetHeight;
            document.body.style.paddingTop = navbar_height + 'px';
        } else {
            document.getElementById('navbar-top').classList.remove('fixed-top');
            // Remove padding top from body
            document.body.style.paddingTop = '0';
        }
    });
});

// Adding functionality to the "back to top" button
let mybutton = document.getElementById("btn-back-to-top");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

// When the user clicks on the button, scroll to the top of the document
mybutton.addEventListener("click", function () {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
});

// Contact form functionality with EmailJS integration
(function () {
    emailjs.init("OlLhTc3O3MVEIS6B6");
})();

document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault();

    emailjs.sendForm("service_gacv4zn", "template_go460ea", this)
        .then(function (response) {
            alert("Message sent successfully!");
            document.getElementById("contact-form").reset();
        }, function (error) {
            alert("Failed to send message. Try again later.");
            console.log(error);
        });

    // Gather form data manually for custom API
    const formData = new FormData(this);
    const data = {
        from_name: formData.get("from_name"),
        email_id: formData.get("email_id"),
        phone: formData.get("phone"),
        message: formData.get("message")
    };

    // Send data to your custom API endpoint
    fetch("https://your-api-endpoint.com/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then((res) => res.json())
    .then((resData) => {
        console.log("API success:", resData);
    })
    .catch((err) => {
        console.error("API error:", err);
    });
});




// ✅ EmailJS 
emailjs.init("cdbOvDAtn7avGpgGk");

// ✅ Contact Modal Form (navbar Contact button)
document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault();
    emailjs.sendForm("service_gacv4zn", "template_go460ea", this)
        .then(function () {
            alert("Message sent successfully!");
            document.getElementById("contact-form").reset();
            var modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
            if (modal) modal.hide();
        })
        .catch(function (error) {
            alert("Failed to send message. Try again later.");
            console.error(error);
        });
});

// ✅ Hire Me Button — Modal 
document.getElementById("hireMeButton").addEventListener("click", function () {
    var modal = new bootstrap.Modal(document.getElementById('hireModal'));
    modal.show();
});

// ✅ Hire Me Form
document.getElementById("hire-form").addEventListener("submit", function (event) {
    event.preventDefault();
    emailjs.sendForm("service_gacv4zn", "template_go460ea", this)
        .then(function () {
            alert("Message sent successfully!");
            document.getElementById("hire-form").reset();
            var modal = bootstrap.Modal.getInstance(document.getElementById('hireModal'));
            if (modal) modal.hide();
        })
        .catch(function (error) {
            alert("Failed to send message. Try again later.");
            console.error(error);
        });
});

// ✅ Contact Section Form 
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();
    emailjs.sendForm("service_gacv4zn", "template_go460ea", this)
        .then(function () {
            alert("Message sent successfully!");
            document.getElementById("contactForm").reset();
        })
        .catch(function (error) {
            alert("Failed to send message. Try again later.");
            console.error(error);
        });
});