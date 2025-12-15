// Job listings data
const jobs = [
    {
        id: 1,
        title: "Software Engineer",
        category: "Engineering",
        location: "Bangalore",
        type: "Full-time",
        experience: "2-5 years",
        description: "We are looking for a talented Software Engineer to join our engineering team. You will be responsible for designing, developing, and maintaining high-quality software solutions.",
        responsibilities: [
            "Design and develop scalable software applications",
            "Write clean, maintainable, and efficient code",
            "Collaborate with cross-functional teams to define and implement new features",
            "Participate in code reviews and provide constructive feedback",
            "Troubleshoot and debug applications",
            "Stay up-to-date with emerging technologies and industry trends"
        ],
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "2-5 years of experience in software development",
            "Proficiency in Java, Python, or JavaScript",
            "Experience with web frameworks (Spring, Django, React, etc.)",
            "Strong problem-solving and analytical skills",
            "Excellent communication and teamwork abilities"
        ]
    },
    {
        id: 2,
        title: "AI/ML Engineer",
        category: "AI",
        location: "Bangalore",
        type: "Full-time",
        experience: "3-6 years",
        description: "Join our AI team to build cutting-edge machine learning models and AI-powered solutions that solve complex business problems.",
        responsibilities: [
            "Design and implement machine learning models and algorithms",
            "Develop AI-powered features and applications",
            "Optimize model performance and accuracy",
            "Collaborate with data scientists and engineers",
            "Deploy and maintain ML models in production",
            "Research and implement state-of-the-art AI techniques"
        ],
        requirements: [
            "Master's degree in Computer Science, AI, or related field",
            "3-6 years of experience in machine learning/AI",
            "Strong knowledge of ML frameworks (TensorFlow, PyTorch, scikit-learn)",
            "Experience with Python and data processing libraries",
            "Understanding of deep learning, NLP, or computer vision",
            "Experience with cloud platforms (AWS, Azure, GCP)"
        ]
    },
    {
        id: 3,
        title: "DevOps Engineer",
        category: "DevOps",
        location: "Hyderabad",
        type: "Full-time",
        experience: "2-4 years",
        description: "We're seeking a DevOps Engineer to help us build and maintain our infrastructure, automate deployments, and ensure system reliability.",
        responsibilities: [
            "Build and maintain CI/CD pipelines",
            "Manage cloud infrastructure and services",
            "Automate deployment and configuration processes",
            "Monitor system performance and reliability",
            "Implement security best practices",
            "Troubleshoot infrastructure and deployment issues"
        ],
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "2-4 years of DevOps experience",
            "Experience with Docker, Kubernetes, and containerization",
            "Proficiency in scripting (Bash, Python, etc.)",
            "Knowledge of CI/CD tools (Jenkins, GitLab CI, GitHub Actions)",
            "Experience with AWS, Azure, or GCP"
        ]
    },
    {
        id: 4,
        title: "Cloud Solutions Architect",
        category: "Cloud",
        location: "Remote",
        type: "Full-time",
        experience: "5-8 years",
        description: "Lead the design and implementation of cloud-based solutions for enterprise clients. Guide teams in adopting cloud technologies and best practices.",
        responsibilities: [
            "Design scalable and secure cloud architectures",
            "Lead cloud migration projects",
            "Provide technical guidance to development teams",
            "Evaluate and recommend cloud services and tools",
            "Ensure compliance with security and governance standards",
            "Create architecture documentation and diagrams"
        ],
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "5-8 years of experience in cloud architecture",
            "AWS, Azure, or GCP certification required",
            "Strong knowledge of cloud services and patterns",
            "Experience with microservices and serverless architectures",
            "Excellent communication and leadership skills"
        ]
    },
    {
        id: 5,
        title: "Senior Frontend Developer",
        category: "Engineering",
        location: "Bangalore",
        type: "Full-time",
        experience: "4-7 years",
        description: "Create exceptional user experiences by building modern, responsive web applications using the latest frontend technologies.",
        responsibilities: [
            "Develop responsive and performant web applications",
            "Implement UI/UX designs with pixel-perfect precision",
            "Optimize applications for maximum speed and scalability",
            "Collaborate with designers and backend developers",
            "Write reusable and maintainable code",
            "Mentor junior developers"
        ],
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "4-7 years of frontend development experience",
            "Expert knowledge of React, Vue.js, or Angular",
            "Proficiency in HTML5, CSS3, JavaScript/TypeScript",
            "Experience with state management (Redux, Vuex, etc.)",
            "Strong understanding of web performance optimization"
        ]
    },
    {
        id: 6,
        title: "Cloud Infrastructure Engineer",
        category: "Cloud",
        location: "Hyderabad",
        type: "Full-time",
        experience: "3-5 years",
        description: "Build and maintain robust cloud infrastructure that powers our enterprise applications and services.",
        responsibilities: [
            "Design and implement cloud infrastructure solutions",
            "Manage and optimize cloud resources",
            "Implement infrastructure as code (IaC)",
            "Ensure high availability and disaster recovery",
            "Monitor and troubleshoot infrastructure issues",
            "Implement cost optimization strategies"
        ],
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "3-5 years of cloud infrastructure experience",
            "Experience with Terraform, CloudFormation, or similar IaC tools",
            "Strong knowledge of AWS, Azure, or GCP",
            "Understanding of networking and security concepts",
            "Experience with monitoring tools (CloudWatch, Datadog, etc.)"
        ]
    },
    {
        id: 7,
        title: "Frontend Developer",
        category: "Engineering",
        location: "Remote",
        type: "Full-time",
        experience: "1-3 years",
        description: "Join our frontend team to build beautiful and functional user interfaces for web applications.",
        responsibilities: [
            "Develop new user-facing features",
            "Build reusable code and libraries",
            "Ensure technical feasibility of UI/UX designs",
            "Optimize applications for performance",
            "Collaborate with team members and stakeholders",
            "Participate in code reviews"
        ],
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "1-3 years of frontend development experience",
            "Strong proficiency in JavaScript and modern frameworks",
            "Knowledge of HTML5 and CSS3",
            "Familiarity with version control (Git)",
            "Good problem-solving skills"
        ]
    },
    {
        id: 8,
        title: "Site Reliability Engineer (SRE)",
        category: "DevOps",
        location: "Remote",
        type: "Full-time",
        experience: "3-6 years",
        description: "Ensure the reliability, performance, and scalability of our production systems through automation and engineering practices.",
        responsibilities: [
            "Maintain system reliability and uptime",
            "Develop automation tools and scripts",
            "Implement monitoring and alerting solutions",
            "Perform capacity planning and scaling",
            "Participate in incident response and post-mortems",
            "Improve system observability and debugging"
        ],
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "3-6 years of SRE or DevOps experience",
            "Strong programming skills (Python, Go, etc.)",
            "Experience with Kubernetes and container orchestration",
            "Knowledge of monitoring tools (Prometheus, Grafana, etc.)",
            "Understanding of distributed systems"
        ]
    }
];

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Job filtering and rendering
function renderJobs(filteredJobs = jobs) {
    const jobsGrid = document.getElementById('jobsGrid');
    jobsGrid.innerHTML = '';

    if (filteredJobs.length === 0) {
        jobsGrid.innerHTML = '<p style="text-align: center; color: var(--gray); grid-column: 1/-1;">No jobs found matching your criteria.</p>';
        return;
    }

    filteredJobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        jobCard.innerHTML = `
            <div class="job-header">
                <span class="job-badge">${job.experience}</span>
                <h3>${job.title}</h3>
                <p class="job-category">${job.category}</p>
            </div>
            <div class="job-details">
                <div class="job-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${job.location}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-clock"></i>
                    <span>${job.type}</span>
                </div>
            </div>
        `;
        
        jobCard.addEventListener('click', () => openJobModal(job));
        jobsGrid.appendChild(jobCard);
    });
}

// Filter jobs
function filterJobs() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const locationFilter = document.getElementById('locationFilter').value;

    let filteredJobs = jobs;

    if (categoryFilter !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.category === categoryFilter);
    }

    if (locationFilter !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.location === locationFilter);
    }

    renderJobs(filteredJobs);
}

// Event listeners for filters
document.getElementById('categoryFilter').addEventListener('change', filterJobs);
document.getElementById('locationFilter').addEventListener('change', filterJobs);

// Open job modal
function openJobModal(job) {
    const modal = document.getElementById('jobModal');
    const jobDetails = document.getElementById('jobDetails');

    jobDetails.innerHTML = `
        <div class="job-modal-header">
            <h2>${job.title}</h2>
            <p style="color: var(--gray); margin-top: 0.5rem;">${job.category}</p>
        </div>
        <div class="job-modal-meta">
            <div class="job-modal-meta-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${job.location}</span>
            </div>
            <div class="job-modal-meta-item">
                <i class="fas fa-clock"></i>
                <span>${job.type}</span>
            </div>
            <div class="job-modal-meta-item">
                <i class="fas fa-briefcase"></i>
                <span>${job.experience}</span>
            </div>
        </div>
        <div class="job-description">
            <p>${job.description}</p>
            <h3>Key Responsibilities:</h3>
            <ul>
                ${job.responsibilities.map(item => `<li>${item}</li>`).join('')}
            </ul>
            <h3>Requirements:</h3>
            <ul>
                ${job.requirements.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        <button class="btn btn-primary apply-button" onclick="applyForJob('${job.title}')">
            Apply Now <i class="fas fa-envelope"></i>
        </button>
    `;

    modal.style.display = 'block';
}

// Close modal
const modal = document.getElementById('jobModal');
const closeModal = document.querySelector('.close-modal');

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Apply for job - Opens email client with pre-filled information
function applyForJob(jobTitle) {
    const subject = encodeURIComponent(`Application for ${jobTitle} Position`);
    const body = encodeURIComponent(`Dear Hiring Manager,

I am writing to express my interest in the ${jobTitle} position at YJONIX Technologies.

Please find my resume attached for your consideration.

I look forward to discussing how my skills and experience align with your requirements.

Best regards,
[Your Name]

---
Note: Please attach your resume to this email before sending.`);

    const mailtoLink = `mailto:mohdasi1213@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
}

// Contact form submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const company = document.getElementById('company').value;
    const message = document.getElementById('message').value;

    const subject = encodeURIComponent(`Contact Form Submission from ${fullName}`);
    const body = encodeURIComponent(`Name: ${fullName}
Email: ${email}
Company: ${company}

Message:
${message}`);

    const mailtoLink = `mailto:mohdasi1213@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;

    // Reset form
    contactForm.reset();
    alert('Your default email client will open. Please send the email to complete your message.');
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Render all jobs initially
    renderJobs();

    // Add scroll animation to cards
    const animateElements = document.querySelectorAll('.service-card, .about-card, .insight-card, .industry-card, .job-card');
    animateElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
});

// Add fade-in animation to hero content
window.addEventListener('load', () => {
    document.querySelector('.hero-content').classList.add('fade-in');
});
