document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetTab = button.getAttribute("data-tab");

            // Remove active from all buttons
            tabButtons.forEach(btn => btn.classList.remove("active"));

            // Hide all content
            tabContents.forEach(content => content.classList.remove("active"));

            // Activate clicked button
            button.classList.add("active");

            // Show selected content
            document.getElementById(targetTab).classList.add("active");
        });
    });
});
