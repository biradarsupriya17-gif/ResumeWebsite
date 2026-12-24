
// Display current year using JavaScript
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("year").textContent =
        new Date().getFullYear();

});

// jQuery functionality
$(document).ready(function() {

    // Fade in the page content
    $(".container, .home").hide().fadeIn(1000);

    // Navigation hover effect
    $("nav a").hover(
        function() {
            $(this).css("color", "#60a5fa");
        },
        function() {
            $(this).css("color", "white");
        }
    );

});
