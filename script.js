// SKILLS SCROLL ANIMATION

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(card => {
    observer.observe(card);
});


// IMAGE CAROUSEL

document.querySelectorAll(".project-slider").forEach(slider => {

    const slides = slider.querySelectorAll(".slide");
    const next = slider.querySelector(".next");
    const prev = slider.querySelector(".prev");

    let currentIndex = 0;

    function showSlide(index) {

        slides[currentIndex].classList.remove("active");

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
    }

    next.addEventListener("click", (event) => {
        event.stopPropagation();
        showSlide(currentIndex + 1);
    });

    prev.addEventListener("click", (event) => {
        event.stopPropagation();
        showSlide(currentIndex - 1);
    });

    // Automatic image sliding

    let autoSlide = setInterval(() => {
        showSlide(currentIndex + 1);
    }, 3000);

    // Pause when hovering over the image

    slider.addEventListener("mouseenter", () => {
        clearInterval(autoSlide);
    });

    slider.addEventListener("mouseleave", () => {
        clearInterval(autoSlide);

        autoSlide = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 3000);
    });

});


// PROJECT DESCRIPTION POPUP

const projectCards = document.querySelectorAll(".project-card");

const modal = document.getElementById("projectModal");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalGithub = document.getElementById("modalGithub");

const closeModal = document.getElementById("closeModal");


// Open popup when project card is clicked

projectCards.forEach(card => {

    card.addEventListener("click", () => {

        modalTitle.textContent = card.dataset.title;

        modalDescription.textContent = card.dataset.description;

        const repositoryUrl = card.dataset.github;
        if (repositoryUrl && /^https:\/\//i.test(repositoryUrl)) {
            modalGithub.href = repositoryUrl;
            modalGithub.hidden = false;
        } else {
            modalGithub.removeAttribute("href");
            modalGithub.hidden = true;
        }

        modal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


// Close popup using close button

function hideModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";

}

closeModal.addEventListener("click", hideModal);


// Close popup when clicking outside the box

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        hideModal();
    }

});


// Close popup using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        hideModal();
    }

});

// ====================================
// JAPANESE DIGITAL STORYBOOK
// ====================================


// ALL STORYBOOK CONTENT

const storyBooks = {

    academic: [

        {
            leftTitle: "My Learning Journey 📚",
            leftContent: `
            <p>My academic journey began in LKG and continued through 12th standard, completing 14 years of school education.</p>

            <p>Throughout these years, I studied in the <strong>English medium</strong>, while also learning Tamil, my native language, and Hindi.</p>

            <p>I was a dedicated student who consistently maintained good academic performance, generally scoring above 60% in my examinations.</p>
        `,

            rightTitle: "School Milestones 🎓",
            rightContent: `
            <p>📖 <strong>10th Standard – 94%</strong></p>
            <p>I performed well across my subjects and achieved 94%, making it one of my significant academic milestones.</p>

            <p>📖 <strong>12th Standard – 72.2%</strong></p>
            <p>The COVID-19 pandemic brought unexpected changes to my regular classroom learning. Despite those challenges, I continued my studies and successfully completed my higher secondary education with 72.2%.</p>
        `,
        },
        {
            leftTitle: "My Journey into Technology 🎓",
            leftContent: `
            <p>In 2022, I began a new chapter by choosing <strong>Bachelor of Technology in Information Technology</strong> at Global Institute of Engineering and Technology, Ranipet.</p>

            <p>At that time, Information Technology was a growing field that attracted my interest in computers, programming and emerging technologies.</p>

            <p>Throughout my four-year undergraduate journey (2022–2026), I developed knowledge in programming, database management, web technologies and other areas of computer science.</p>
         `,

            rightTitle: "Academic Achievements 🎓",
            rightContent: `
              <ul>
                <li>CGPA: <strong>8.56 / 10</strong></li>
                <li>Equivalent Percentage: <strong>85.6%</strong></li>
                <li><strong>First Class with Distinction</strong></li>
                <li>Successfully completed the degree without any backlogs.</li>
            </ul>

            <p>From my first steps in school to graduating with distinction, every stage has contributed to my academic growth and shaped my interest in technology.</p>
        `
        }
    ],

    activities: [

        {
            leftTitle: "My Artistic World 🎨",
            leftContent: `
            <p>Art has always been one of my favourite ways to express creativity through realistic drawings, paintings and pencil sketches.</p>

            <p>I participated in several school and external drawing competitions.</p>

            <p>🏆 Secured <strong>2nd Place</strong> in the World Diabetes Day Drawing Competition conducted by CMC, receiving a shield, medal and certificate.</p>
        `,

            rightTitle: "Dance, Sports & Culture 💃",
            rightContent: `
            <p><strong>Classical Dance</strong></p>
            <p>I trained in Bharatanatyam and completed my formal dance training in 8th standard.</p>

            <p><strong>Sports & Athletics 🏃</strong></p>
            <p>Participated in triple jump, long jump and relay races, securing <strong>3rd Place</strong> in the 3 × 400m relay. I often ran the final leg for my team.</p>

            <p><strong>Cultural Activities 🌸</strong></p>
            <p>Actively participated in various cultural programmes and school activities.</p>
        `
        },

        {
            leftTitle: "Beyond the Classroom 🎤",
            leftContent: `
            <p>I actively participated in college hackathons and technical events, exploring new ideas and collaborating with friends.</p>

            <p>During my third semester, I helped organize and conduct a college symposium, coordinating events and guiding participants during their presentations.</p>
        `,

            rightTitle: "Presentations & Leadership ✨",
            rightContent: `
            <p>I presented technical topics alongside my friends at different colleges, explaining concepts through PowerPoint presentations in English.</p>

            <p>These experiences helped me develop:</p>

            <ul>
                <li>Communication</li>
                <li>Leadership</li>
                <li>Teamwork</li>
                <li>Public Speaking</li>
                <li>Presentation Skills</li>
            </ul>

            <p>I enjoy sharing knowledge, presenting ideas and working with people.</p>
        `
        }

    ],



    coding: [

        {
            leftTitle: "The Beginning of Coding 💻",
            leftContent: ` 
            <p> My interest in programming started after my second semester. </p>

    <p> A teacher made coding so interesting that I began exploring programming beyond my classroom lessons. </p>

    <p> That experience encouraged me to explore different IT career paths. </p>
    `,

            rightTitle: "Choosing Development",
            rightContent: ` <p> After researching different opportunities,
    I decided to begin my journey with Full Stack Development. </p>

    <p> I explored Java,
    HTML,
    CSS,
    JavaScript,
    databases and how frontend and backend technologies work together. </p>

    <p> One line of code at a time,
    my curiosity became a practical skill! </p>
    `
        },

        {
            leftTitle: "My Internship Experience",
            leftContent: ` 
            <p> <strong> Full Stack Development in Java </strong></p>

    <p> TechVolt Software Pvt.Ltd.,
    Coimbatore </p>

    <p> February 2026– May 2026 </p>
    `,

            rightTitle: "What I Developed",
            rightContent: ` <p> I worked on a Java - based Food Delivery Application. </p>

    <ul>
    <li> Admin module </li> 
    <li> Customer module </li> 
    <li> Hotel management module </li> 
    <li> Java Servlets </li> 
    <li> MySQL integration </li> 
    </ul>

    <p> This experience helped me understand real - world application development. </p>
    `
        }

    ],


    machinelearning: [

        {
            leftTitle: "Discovering AI & ML 🤖",
            leftContent: ` 
            <p> As technology continued evolving,
    I became fascinated by Artificial Intelligence and Machine Learning. </p>

    <p> I realised that technology is not only about writing code manually,
    but also about creating intelligent solutions that make work easier and more efficient. </p>
    `,

            rightTitle: "Exploring Machine Learning",
            rightContent: ` <p> I started learning Machine Learning with Python and exploring data preprocessing,
    analysis and machine learning fundamentals. </p>

    <p> <strong> My internship: </strong></p >

        <p> GradTwin Service Pvt.Ltd.,
    Chennai </p>

    <p> July 2026– September 2026 </p>
    `
        },

        {
            leftTitle: "Combining My Skills",
            leftContent: ` 
            <p> My next goal is to combine my Full Stack Development knowledge with Machine Learning. </p>

    <p> I am exploring how these technologies can work together to build useful,
    practical applications. </p>
    `,

            rightTitle: "My Technical Direction",
            rightContent: `
            <ul>
    <li> Python programming </li> 
    <li> Machine Learning </li> 
    <li> Data Analytics </li> 
    <li> Full Stack Development </li> 
    <li> Real - world applications </li> 
    </ul>

    <p> My learning journey is still growing,
    and I am excited about what comes next! </p>
    `
        }

    ],


    agriculture: [

        {
            leftTitle: "A Connection to Agriculture 🌱",
            leftContent: ` 
            <p> Coming from an agricultural family,
    agriculture has always been close to my heart. </p>

    <p> I have seen how technology could help make agricultural activities more efficient and accessible. </p>

    <p> This inspired me to explore the connection between IT and agriculture. </p>
    `,

            rightTitle: "Smart AgriHub",
            rightContent: ` 
            <p> <strong> Smart AgriHub– The Great Crop Escape </strong></p>

    <p> An individual project developed using Python,
    HTML,
    CSS and JavaScript. </p>

    <ul>
    <li> Crop recommendations </li> 
    <li> Crop analytics </li> 
    <li> Resource tracking </li> 
    <li> Agricultural advisory </li> 
    </ul>
    `
        },

        {
            leftTitle: "Technology Without Borders",
            leftContent: ` 
    <p> I believe technology should not be restricted to one particular field. </p>

    <p> Machine Learning and software development can be explored in agriculture,
    healthcare,
    aviation and many other areas. </p>
    `,

            rightTitle: "My Bigger Goal",
            rightContent: ` 
    <p> I want to use my IT knowledge to understand real - world problems and develop practical solutions that can help people. </p>

    
    <p> For me,
    innovation means turning what I learn into something useful! </p>
    `
        }

    ],


    japan: [

        {
            leftTitle: "My Next Chapter 🇯🇵",
            leftContent: ` 
    <p> One of my biggest academic goals is to pursue a Master 's degree in Japan.</p>

    <p> I am interested in Japan because of its technological innovation,
    research environment and opportunities
    for international students. </p>
    `,

            rightTitle: "Exploring Universities",
            rightContent: `
             <p> I have been actively researching Japanese universities,
    exploring Master 's programmes and studying professors'
    research interests. </p>

    <p> I am also reaching out to professors whose research aligns with my interests. </p>
    `
        },

        {
            leftTitle: "My Research Aspirations 🌸",
            leftContent: ` 
            <p> I am particularly interested in Machine Learning and Smart Agriculture. </p>

    <p> I hope to strengthen my technical knowledge,
    research abilities and problem - solving skills through postgraduate study. </p>
    `,

            rightTitle: "The Dream Ahead",
            rightContent: ` 
            <p> I am working towards securing a fully funded scholarship opportunity so I can focus wholeheartedly on learning and research. </p>

    <p> I may still have many things to learn,
    but I bring curiosity,
    dedication and the courage to ask questions. </p>

    <p> <strong > My next chapter begins in Japan.また会いましょう!🌸 </strong></p>
    `
        }

    ]

};


// BOOK ELEMENTS

const bookModal = document.getElementById("bookModal");

const leftTitle = document.getElementById("leftTitle");
const leftContent = document.getElementById("leftContent");

const rightTitle = document.getElementById("rightTitle");
const rightContent = document.getElementById("rightContent");

const leftNumber = document.getElementById("leftNumber");
const rightNumber = document.getElementById("rightNumber");

const pageStatus = document.getElementById("bookPageStatus");

const previousButton = document.getElementById("previousPage");
const nextButton = document.getElementById("nextPage");

const closeBook = document.getElementById("bookClose");

let currentBook = [];
let currentSpread = 0;


// OPEN BOOK

document.querySelectorAll(".book-card").forEach(card => {

    card.addEventListener("click", () => {

        const bookName = card.dataset.book;

        currentBook = storyBooks[bookName];

        currentSpread = 0;

        displayBookPages();

        bookModal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


// DISPLAY TWO PAGES

function displayBookPages() {

    const page = currentBook[currentSpread];

    if (!page) return;

    // Restart page animation

    document.querySelectorAll(".page-content").forEach(content => {
        content.style.animation = "none";
        void content.offsetWidth;
        content.style.animation = "pageAppear 0.5s ease";
    });

    leftTitle.textContent = page.leftTitle;
    leftContent.innerHTML = page.leftContent;

    rightTitle.textContent = page.rightTitle;
    rightContent.innerHTML = page.rightContent;

    leftNumber.textContent = String(currentSpread * 2 + 1).padStart(2, "0");

    rightNumber.textContent = String(currentSpread * 2 + 2).padStart(2, "0");

    pageStatus.textContent = `Spread ${currentSpread + 1 } / ${currentBook.length}`;

    previousButton.disabled = currentSpread === 0;

    nextButton.disabled = currentSpread === currentBook.length - 1;

}


// NEXT PAGE

nextButton.addEventListener("click", () => {

    if (currentSpread < currentBook.length - 1) {

        currentSpread++;

        displayBookPages();

    }

});


// PREVIOUS PAGE

previousButton.addEventListener("click", () => {

    if (currentSpread > 0) {

        currentSpread--;

        displayBookPages();

    }

});


// CLOSE BOOK

function closeDigitalBook() {

    bookModal.classList.remove("show");

    document.body.style.overflow = "";

}

closeBook.addEventListener("click", closeDigitalBook);


// CLICK OUTSIDE THE BOOK

bookModal.addEventListener("click", (event) => {

    if (event.target === bookModal) {

        closeDigitalBook();

    }

});


// ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && bookModal.classList.contains("show")) {

        closeDigitalBook();

    }

});
// NAVBAR ACTIVE LINK ON CLICK AND SCROLL

const navLinks = document.querySelectorAll(".nav-links a");

const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(section => section !== null);

// Update active underline
function updateActiveLink() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 180) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });
}

// Update while scrolling
window.addEventListener("scroll", updateActiveLink);

// Update when clicking
navLinks.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});

// Initial active link
window.addEventListener("load", updateActiveLink);
