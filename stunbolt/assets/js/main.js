document.addEventListener('DOMContentLoaded', function () {
  const target = document.getElementById('fbicon');

  if (target) {
    target.addEventListener('mouseover', function () {
      target.style.opacity = '0.5';
    });

    target.addEventListener('mouseout', function () {
      target.style.opacity = '1';
    });
  }
});

document.addEventListener('DOMContentLoaded', function () {
  const elements = document.querySelectorAll('.scroll-color-img, .fade-in, .fade-in-up, .slide-in-left, .slide-in-right');
  if (elements.length === 0) {
    console.warn('No elements found for scroll animations.');
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          void entry.target.offsetHeight; // Force reflow for reliable transitions
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3, rootMargin: '50px' }
  );
  elements.forEach(element => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      element.classList.add('visible');
    } else {
      observer.observe(element);
    }
  });
});

document.getElementById('form-box').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop immediate form submission

    const messageBox = document.getElementById('submitMessage');
    const formData = new FormData(this);

    // Display the fade-in message
    messageBox.style.display = 'block';
    setTimeout(() => messageBox.classList.add('show'), 10);

    // Submit form via AJAX
    fetch('contact.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.text();
    })
    .then(data => {
        // Success - keep showing success message
        setTimeout(() => {
            messageBox.classList.remove('show');
            setTimeout(() => {
                messageBox.style.display = 'none';
                // Reset form
                document.getElementById('form-box').reset();
            }, 500);
        }, 2000);
    })
    .catch(error => {
        // Error handling
        messageBox.innerHTML = '<p class="mb-0">Sorry, there was an error. Please try again or email us directly.</p>';
        setTimeout(() => {
            messageBox.classList.remove('show');
            setTimeout(() => {
                messageBox.style.display = 'none';
                messageBox.innerHTML = '<p class="mb-0">We will reply as soon as we can!</p>';
            }, 500);
        }, 3000);
    });
});

(function(){try{if(!document.documentElement.hasAttribute('data-pg-ia-disabled')) { window.pgia_small_mq=typeof pgia_small_mq=='string'?pgia_small_mq:'(max-width:767px)';window.pgia_large_mq=typeof pgia_large_mq=='string'?pgia_large_mq:'(min-width:768px)';var style = document.createElement('style');var pgcss='html:not(.pg-ia-no-preview) [data-pg-ia-hide=""] {opacity:0;visibility:hidden;}html:not(.pg-ia-no-preview) [data-pg-ia-show=""] {opacity:1;visibility:visible;display:block;}';if(document.documentElement.hasAttribute('data-pg-id') && document.documentElement.hasAttribute('data-pg-mobile')) {pgia_small_mq='(min-width:0)';pgia_large_mq='(min-width:99999px)'} pgcss+='@media ' + pgia_small_mq + '{ html:not(.pg-ia-no-preview) [data-pg-ia-hide="mobile"] {opacity:0;visibility:hidden;}html:not(.pg-ia-no-preview) [data-pg-ia-show="mobile"] {opacity:1;visibility:visible;display:block;}}';pgcss+='@media ' + pgia_large_mq + '{html:not(.pg-ia-no-preview) [data-pg-ia-hide="desktop"] {opacity:0;visibility:hidden;}html:not(.pg-ia-no-preview) [data-pg-ia-show="desktop"] {opacity:1;visibility:visible;display:block;}}';style.innerHTML=pgcss;document.querySelector('head').appendChild(style);}}catch(e){console&&console.log(e);}})();

// JavaScript to handle scroll detection
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.fade-in-down');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // Add class to trigger animation
                observer.unobserve(entry.target); // Stop observing once animated (one-time effect)
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is in view (adjust as needed)
    });

    elements.forEach(el => observer.observe(el)); // Start observing each element
});

document.addEventListener('DOMContentLoaded', function() {
  const video = document.getElementById('background-video');
  
  // Detect if mobile/touch device
  const isMobile = ('maxTouchPoints' in navigator) && navigator.maxTouchPoints > 0;
  
  // Select sources based on detection
  const webmSrc = isMobile ? 'assets/portrait.webm' : 'assets/lands.webm';
  const mp4Src = isMobile ? 'assets/portrait.mp4' : 'assets/lands.mp4';

  // Create and append WebM source
  const sourceWebm = document.createElement('source');
  sourceWebm.src = webmSrc;
  sourceWebm.type = 'video/webm';
  video.appendChild(sourceWebm);

  // Create and append MP4 source
  const sourceMp4 = document.createElement('source');
  sourceMp4.src = mp4Src;
  sourceMp4.type = 'video/mp4';
  video.appendChild(sourceMp4);
  
  // Reload the video to apply sources (ensures autoplay starts)
  video.load();
  video.play(); // Optional redundancy for autoplay on some browsers
});

// Enhanced JavaScript for navbar sliding behavior
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar-sliding');
    const home = document.getElementById('home');
    let slideTimeout = null;
    let isSlidUp = false;
    let scrolledPast = false;
    let isLargeScreen = window.innerWidth >= 992; // lg breakpoint

    // Update scrolledPast on load
    scrolledPast = window.scrollY > (home ? home.offsetHeight : 0);

    // Initial state based on screen size
    if (isLargeScreen) {
        navbar.classList.add('slid-up');
        isSlidUp = true;
    } else {
        navbar.classList.remove('slid-up');
        isSlidUp = false;
    }

    // Function to slide up after delay
    function startSlideUpTimer() {
        if (slideTimeout) clearTimeout(slideTimeout);
        slideTimeout = setTimeout(() => {
            navbar.classList.add('slid-up');
            isSlidUp = true;
        }, 2000); // 2 seconds delay
    }

    // Function to slide down immediately
    function slideDown() {
        if (slideTimeout) clearTimeout(slideTimeout);
        navbar.classList.remove('slid-up');
        isSlidUp = false;
    }

    // Mouse enter event
    navbar.addEventListener('mouseenter', function() {
        if (isLargeScreen) {
            if (isSlidUp && scrolledPast) {
                slideDown();
            } else {
                if (slideTimeout) clearTimeout(slideTimeout);
            }
        }
    });

    // Mouse leave event
    navbar.addEventListener('mouseleave', function() {
        if (isLargeScreen) {
            startSlideUpTimer();
        }
    });

    // Scroll event to handle showing while scrolling, hiding after stop, and forcing hide when back to top
    window.addEventListener('scroll', function() {
        if (isLargeScreen) {
            const currentPast = window.scrollY > (home ? home.offsetHeight : 0);
            if (!currentPast && !isSlidUp) {
                if (slideTimeout) clearTimeout(slideTimeout);
                navbar.classList.add('slid-up');
                isSlidUp = true;
            }
            scrolledPast = currentPast;

            // New: Show while scrolling (if past home), and reset hide timer to start after last scroll
            if (scrolledPast) {
                slideDown(); // Show immediately on scroll
                startSlideUpTimer(); // Reset the 2s timer (will hide after scrolling stops)
            }
        }
    });

    // Resize event to handle screen size changes
    window.addEventListener('resize', function() {
        const newIsLarge = window.innerWidth >= 992;
        if (newIsLarge !== isLargeScreen) {
            isLargeScreen = newIsLarge;
            if (!isLargeScreen) {
                // On smaller screens, always show fully
                slideDown();
            } else {
                // On larger screens, reset to initial behavior
                if (!scrolledPast) {
                    navbar.classList.add('slid-up');
                    isSlidUp = true;
                } else {
                    // If scrolled past, slide up immediately (assuming not hovered)
                    navbar.classList.add('slid-up');
                    isSlidUp = true;
                }
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const collapseElement = document.querySelector('#navbarNavDropdown-2');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (collapseElement.classList.contains('show')) {
                const collapse = new bootstrap.Collapse(collapseElement);
                collapse.hide();
            }
        });
    });
});

var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
})

var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
})

document.querySelectorAll('.navbar-nav .nav-link, .navbar-collapse a').forEach(link => {
  link.addEventListener('click', () => {
    const navbar = document.querySelector('.navbar-collapse');
    if (navbar.classList.contains('show')) {
    const collapse = bootstrap.Collapse.getInstance(navbar);
    collapse.hide();
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
    const popup = document.getElementById('popup-bubble');
    const closeButton = popup.querySelector('.close-button');

    // Show after 10 seconds with appear animation
    setTimeout(() => {
        popup.classList.add('appear');
    }, 10000);

    // First hop after another 30 seconds (total 40s)
    setTimeout(() => {
        popup.classList.add('hop');
    }, 40000);

    // Second hop 5 seconds after first hop (total 45s)
    setTimeout(() => {
        popup.classList.add('hop');
    }, 45000);

    // Fade out 12 seconds after second hop (total 57s), over 10 seconds
    setTimeout(() => {
        popup.classList.add('fade-out');
    }, 57000);

    // Close button functionality
    closeButton.addEventListener('click', () => {
        popup.style.opacity = '0';
        popup.style.pointerEvents = 'none';
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.querySelector('.preloader');
    const video = document.querySelector('.hero video');
    const heroSection = document.querySelector('.hero');

    // Function to hide preloader and show hero section
    const hidePreloader = () => {
        preloader.classList.add('hidden');
        heroSection.classList.add('loaded');
        // Remove preloader from DOM after transition
        setTimeout(() => {
            preloader.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }, 500); // Match transition duration
    };

    // Check if video is loaded
    if (video) {
        video.addEventListener('loadeddata', () => {
            // Wait for animations (e.g., hero-content animations)
            setTimeout(hidePreloader, 1000); // Adjust based on animation duration
        });

        // Fallback: hide preloader after 5 seconds if video fails to load
        setTimeout(hidePreloader, 5000);
    } else {
        // If no video, wait for animations or fallback
        setTimeout(hidePreloader, 1000);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    const progressBar = document.getElementById('progress-bar');

    // Combined scroll handler for progress bar and scrollspy
    let throttleTimeout;
    window.addEventListener('scroll', () => {
        if (!throttleTimeout) {
            throttleTimeout = setTimeout(() => {
                throttleTimeout = null;

                // Progress bar logic
                const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
                const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
                const clientHeight = document.documentElement.clientHeight || window.innerHeight;
                const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100;
                if (progressBar) {
                    progressBar.style.width = scrolled + '%';
                }

                // Scrollspy logic
                let currentSection = '';
                sections.forEach((section) => {
                    const sectionTop = section.offsetTop - 65; // 65px offset for progress bar + buffer
                    if (window.pageYOffset >= sectionTop) {
                        currentSection = section.getAttribute('id');
                    }
                });

                // Handle top of page (before first section)
                if (window.pageYOffset < sections[0].offsetTop - 65) {
                    currentSection = '';
                }

                // Handle bottom of page (force last section active)
                if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight - 10) {
                    currentSection = sections[sections.length - 1].getAttribute('id');
                }

                navLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSection}`) {
                        link.classList.add('active');
                    }
                });
            }, 100); // 100ms throttle for smooth performance
        }
    });

    // Initial call on page load
    const updateActiveNav = () => {
        let currentSection = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 65;
            if (window.pageYOffset >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });
        if (window.pageYOffset < sections[0].offsetTop - 65) {
            currentSection = '';
        }
        if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight - 10) {
            currentSection = sections[sections.length - 1].getAttribute('id');
        }
        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    };
    updateActiveNav();
});