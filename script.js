// Modal Functions
function openAbout() {
    document.getElementById("aboutModal").style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeAbout() {
    document.getElementById("aboutModal").style.display = "none";
    document.body.style.overflow = "auto";
}

// Close if clicking outside the modal box
window.onclick = function(event) {
    let modal = document.getElementById("aboutModal");
    if (event.target == modal) {
        closeAbout();
    }
}

// Initial Entry Animation
document.addEventListener('DOMContentLoaded', () => {
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        heroContent.style.transition = '0.8s ease-out';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 150);
});