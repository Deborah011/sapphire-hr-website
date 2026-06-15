document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const pageLinks = document.getElementById('page-links');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu on hamburger click
    hamburgerMenu.addEventListener('click', function() {
      hamburgerMenu.classList.toggle('active');
      pageLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburgerMenu.classList.remove('active');
        pageLinks.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = document.getElementById('navbar').contains(event.target);
      
      if (!isClickInsideNav && pageLinks.classList.contains('active')) {
        hamburgerMenu.classList.remove('active');
        pageLinks.classList.remove('active');
      }
    });
  });