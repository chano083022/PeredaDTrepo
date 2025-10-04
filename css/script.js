function opentab(tabname, event) {
    var tablinks = document.getElementsByClassName("tab-links");
    var tabcontents = document.getElementsByClassName("tab-contents");

    for (var i = 0; i < tablinks.length; i++) {
      tablinks[i].classList.remove("active-link");
    }

    for (var i = 0; i < tabcontents.length; i++) {
      tabcontents[i].classList.remove("active-tab");
    }

    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
  }
  
  let lastScrollTop = 0; // Variable to track the last scroll position
const header = document.querySelector('.header'); // Select the header
const backToTopBtn = document.getElementById('backToTopBtn'); // Select the Back to Top button

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop) {
        // Scrolling down
        header.classList.add('hidden'); // Hide header
        backToTopBtn.classList.add('hidden'); // Hide Back to Top button
    } else {
        // Scrolling up
        header.classList.remove('hidden'); // Show header
        backToTopBtn.classList.remove('hidden'); // Show Back to Top button
    }
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Update lastScrollTop
});

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


// 2

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navbarLinks = document.querySelectorAll('.navbar a');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const offset = 100; // Adjust the offset to detect sections earlier

        // Check if the section is in view, with an added offset for early detection
        if (pageYOffset >= sectionTop - offset && pageYOffset < sectionTop + sectionHeight - offset) {
            currentSection = section.getAttribute('id');
        }
    });

    navbarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(currentSection)) {
            link.classList.add('active');
        }
    });
});



let currentProjectIndex = 0;

const projectImage = document.querySelector('.project-image img');
const projectTitle = document.querySelector('.project-description h2');
const projectDescription = document.querySelector('.project-description p');

function updateProject() {
const project = projects[currentProjectIndex];
projectImage.src = project.image;
projectTitle.textContent = project.title;
projectDescription.textContent = project.description;
}

document.getElementById('next-project').addEventListener('click', function(e) {
e.preventDefault(); // Prevent the default anchor click behavior
currentProjectIndex = (currentProjectIndex + 1) % projects.length; // Move to the next project, loop back to the start
updateProject();
});

document.getElementById('prev-project').addEventListener('click', function(e) {
e.preventDefault(); // Prevent the default anchor click behavior
currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length; // Move to the previous project, loop to the end
updateProject();
});

// Initialize the project display
updateProject();



function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  