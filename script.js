// Function to add a new recommendation
function addRecommendation() {
    // Get the input field and list element
    const input = document.getElementById("newRec");
    const list = document.getElementById("recList");
    
    // Get the input value and trim whitespace
    const recText = input.value.trim();
    
    // Check if input is not empty
    if (recText !== "") {
        // Create a new list item
        const li = document.createElement("li");
        li.className = "rec-item";
        li.textContent = recText;
        
        // Add animation to new item
        li.style.opacity = "0";
        li.style.transform = "translateY(20px)";
        
        // Append to the list
        list.appendChild(li);
        
        // Animate the new item
        setTimeout(() => {
            li.style.transition = "all 0.5s ease";
            li.style.opacity = "1";
            li.style.transform = "translateY(0)";
        }, 10);
        
        // Show popup alert
        alert("Thank you for your recommendation!");
        
        // Clear the input field
        input.value = "";
    } else {
        // Show alert if input is empty
        alert("Please enter a recommendation before submitting!");
    }
}

// Allow pressing Enter to submit recommendation
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById("newRec");
    
    if (input) {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addRecommendation();
            }
        });
    }
    
    // Add smooth scroll animation for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
