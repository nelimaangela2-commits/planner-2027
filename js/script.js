
// Wait until the HTML page has fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Get all sidebar navigation links
    const navLinks = document.querySelectorAll(".nav-link");

    // Get all the different page sections
    const pages = document.querySelectorAll(".page");

    // Add a click event to every navigation link
    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            // Prevent the browser from jumping to another URL
            event.preventDefault();

            // Get the page name from the data-page attribute
            const selectedPage = link.getAttribute("data-page");

            // Hide all page sections
            pages.forEach(function (page) {
                page.classList.remove("active");
            });

            // Remove the active style from all navigation links
            navLinks.forEach(function (navLink) {
                navLink.classList.remove("active");
            });

            // Show the selected page
            const pageToShow = document.getElementById(selectedPage);

            if (pageToShow) {
                pageToShow.classList.add("active");
            }

            // Highlight the selected navigation link
            link.classList.add("active");
        });

    });

    // Change the greeting according to the current time
    const greeting = document.querySelector(".greeting");

    if (greeting) {
        const hour = new Date().getHours();

        if (hour < 12) {
            greeting.textContent = "Good morning!";
        } else if (hour < 18) {
            greeting.textContent = "Good afternoon!";
        } else {
            greeting.textContent = "Good evening!";
        }
    }

});
