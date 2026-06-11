// --- Initial Eportfolio Data (Customizable via Live Customizer) ---
let portfolioData = {
    name: "Basavanth Reddy",
    role: "Full Stack Developer",
    statusText: "Open for new opportunities",
    tagline: "Crafting high-performance web experiences and scaling backend architectures from Bengaluru, Karnataka.",
    location: "Bengaluru, Karnataka, India",
    bio: "I am a developer who loves building things that live on the internet. My interest in web development started from tinkering with scripting, which taught me how web technologies communicate under the hood. \n\nToday, I specialize in architecting fast, visually striking frontend interfaces and structuring reliable backend APIs. I focus on details, performance, and clean design.",
    email: "basavanthreddy06@gmail.com",
    linkedin: "https://www.linkedin.com/in/basavanth-reddy-a82a8a392",
    github: "https://github.com/basavanth677",
    stats: {
        experience: "2+ Years",
        projectsCount: "12+ Completed"
    },
    skills: [
        { name: "JavaScript / ES6", category: "frontend", percentage: 95 },
        { name: "HTML5 & CSS3", category: "frontend", percentage: 95 },
        { name: "React.js", category: "frontend", percentage: 90 },
        { name: "Tailwind CSS", category: "frontend", percentage: 85 },
        { name: "Node.js & Express", category: "backend", percentage: 90 },
        { name: "Python", category: "backend", percentage: 80 },
        { name: "SQL & PostgreSQL", category: "backend", percentage: 85 },
        { name: "RESTful APIs", category: "backend", percentage: 95 },
        { name: "Git & GitHub", category: "tools", percentage: 90 },
        { name: "Docker", category: "tools", percentage: 75 },
        { name: "Vite & Webpack", category: "tools", percentage: 80 }
    ],
    jobs: [
        {
            title: "Software Engineer Intern",
            company: "TechSolutions Bengaluru",
            period: "Jan 2025 - Present",
            description: "Developed and maintained responsive React user interfaces. Optimized SQL database queries to improve performance by 25%. Collaborated in designing secure RESTful API endpoints for the main product portal."
        },
        {
            title: "Open Source Contributor",
            company: "GitHub Community",
            period: "Jun 2024 - Dec 2024",
            description: "Contributed to multiple developer utilities, resolving performance issues in layout rendering engines. Developed comprehensive unit tests and built documentation packages using modern tooling."
        }
    ],
    projects: [
        {
            title: "Eportfolio Customizer",
            category: "fullstack",
            description: "An interactive personal eportfolio featuring a live customizable layout panel, theme controller, dynamic lists manager, and interactive background.",
            tags: ["HTML5", "CSS3", "JavaScript"],
            githubLink: "https://github.com/basavanth677/EPORTFOLIO",
            liveLink: "#"
        },
        {
            title: "TaskFlow Services API",
            category: "fullstack",
            description: "A robust task and workflow backend system supporting user authentication, workspace segregation, email notifications, and automated cron tasks.",
            tags: ["Node.js", "Express", "PostgreSQL"],
            githubLink: "#",
            liveLink: "#"
        },
        {
            title: "EcoShop Marketplace",
            category: "frontend",
            description: "A visually striking e-commerce store with client-side state caching, smooth card transitions, a robust catalog search, and Stripe payment layouts.",
            tags: ["React", "JavaScript", "CSS3"],
            githubLink: "#",
            liveLink: "#"
        },
        {
            title: "Weatherify Dashboard",
            category: "mobile",
            description: "A weather forecasting application combining real-time coordinate lookup with predictive analysis charts and client caching layouts.",
            tags: ["React Native", "Python", "REST API"],
            githubLink: "#",
            liveLink: "#"
        }
    ]
};

// --- DOM elements cache ---
const dom = {
    // Header & Theme
    themeToggleBtn: document.getElementById('theme-toggle'),
    scrollProgress: document.getElementById('scroll-progress'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileMenuCloseBtn: document.getElementById('mobile-menu-close'),
    mobileMenu: document.getElementById('mobile-menu'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),
    desktopNavLinks: document.querySelectorAll('.desktop-nav .nav-item'),
    sections: document.querySelectorAll('section'),

    // Hero Section
    heroName: document.getElementById('hero-name'),
    heroRole: document.getElementById('hero-title-role'),
    heroTagline: document.getElementById('hero-tagline'),
    heroLocation: document.getElementById('hero-location-text'),
    heroStatus: document.getElementById('hero-status-text'),
    statsExp: document.getElementById('stats-experience'),
    statsProj: document.getElementById('stats-projects-count'),

    // About Section
    aboutHeadline: document.getElementById('about-headline'),
    aboutBio: document.getElementById('about-bio'),
    socialEmail: document.getElementById('social-email'),
    socialLinkedin: document.getElementById('social-linkedin'),
    socialGithub: document.getElementById('social-github'),

    // Skills
    skillsGrid: document.getElementById('skills-grid-container'),
    skillsTabBtns: document.querySelectorAll('.skills-tabs .tab-btn'),

    // Experience
    experienceTimeline: document.getElementById('experience-timeline'),

    // Projects
    projectsGrid: document.getElementById('projects-grid-container'),
    projectsFilterBtns: document.querySelectorAll('.projects-filter .filter-btn'),

    // Contact
    contactEmailLink: document.getElementById('contact-email-link'),
    contactLocationVal: document.getElementById('contact-location-val'),
    contactLinkedinLink: document.getElementById('contact-linkedin-link'),
    contactForm: document.getElementById('contact-form'),
    successModal: document.getElementById('success-modal'),
    closeModalBtn: document.getElementById('close-modal-btn'),

    // Footer
    footerYear: document.getElementById('footer-year'),
    footerName: document.getElementById('footer-name'),

    // Customizer
    customizerToggle: document.getElementById('customizer-toggle'),
    customizerDrawer: document.getElementById('customizer-drawer'),
    customizerClose: document.getElementById('customizer-close'),
    customizerTabBtns: document.querySelectorAll('.customizer-tabs .custom-tab-btn'),
    customizerPanels: document.querySelectorAll('.custom-panel-content'),
    applyCustomizerBtn: document.getElementById('btn-apply-customizer'),
    exportCustomizerBtn: document.getElementById('btn-export-customizer'),

    // Customizer input fields
    editName: document.getElementById('edit-name'),
    editRole: document.getElementById('edit-role'),
    editStatus: document.getElementById('edit-status'),
    editTagline: document.getElementById('edit-tagline'),
    editLocation: document.getElementById('edit-location'),
    editBio: document.getElementById('edit-bio'),
    editEmail: document.getElementById('edit-email'),
    editLinkedin: document.getElementById('edit-linkedin'),
    editGithub: document.getElementById('edit-github'),
    editStatsExp: document.getElementById('edit-stats-exp'),
    editStatsProj: document.getElementById('edit-stats-proj'),

    // Customizer list containers
    editSkillsList: document.getElementById('edit-skills-list'),
    editJobsList: document.getElementById('edit-jobs-list'),
    editProjectsList: document.getElementById('edit-projects-list'),

    // Customizer add buttons
    addSkillBtn: document.getElementById('add-skill-btn'),
    addJobBtn: document.getElementById('add-job-btn'),
    addProjectBtn: document.getElementById('add-project-btn')
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Initialize content from data object
    renderEportfolio(portfolioData);

    // Initialize customizer input values
    populateCustomizerFields(portfolioData);

    // Start Interactive Particle Canvas Background
    initParticles();

    // Set Footer Year
    if (dom.footerYear) {
        dom.footerYear.textContent = new Date().getFullYear();
    }

    // Bind Event Listeners
    setupEventListeners();

    // Trigger Lucide icons generation
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

// --- Dynamic Rendering Logic ---
function renderEportfolio(data) {
    // 1. Text elements
    if (dom.heroName) dom.heroName.textContent = data.name;
    if (dom.heroRole) dom.heroRole.textContent = data.role;
    if (dom.heroTagline) dom.heroTagline.textContent = data.tagline;
    if (dom.heroLocation) dom.heroLocation.textContent = data.location;
    if (dom.heroStatus) dom.heroStatus.textContent = data.statusText;
    
    if (dom.statsExp) dom.statsExp.textContent = data.stats.experience;
    if (dom.statsProj) dom.statsProj.textContent = data.stats.projectsCount;

    if (dom.aboutHeadline) dom.aboutHeadline.textContent = `Solving complex problems as a ${data.role}`;
    if (dom.aboutBio) dom.aboutBio.innerHTML = data.bio.replace(/\n/g, '<br>');

    // Social Links
    if (dom.socialEmail) dom.socialEmail.href = `mailto:${data.email}`;
    if (dom.socialLinkedin) dom.socialLinkedin.href = data.linkedin;
    if (dom.socialGithub) dom.socialGithub.href = data.github;

    if (dom.contactEmailLink) {
        dom.contactEmailLink.href = `mailto:${data.email}`;
        dom.contactEmailLink.textContent = data.email;
    }
    if (dom.contactLocationVal) dom.contactLocationVal.textContent = data.location;
    if (dom.contactLinkedinLink) {
        dom.contactLinkedinLink.href = data.linkedin;
        // Clean display name
        try {
            const cleanUrl = data.linkedin.replace(/https?:\/\/(www\.)?/, '');
            dom.contactLinkedinLink.textContent = cleanUrl;
        } catch {
            dom.contactLinkedinLink.textContent = "LinkedIn Profile";
        }
    }

    if (dom.footerName) dom.footerName.textContent = data.name;

    // 2. Render Skills
    renderSkillsList(data.skills, 'all');

    // 3. Render Experience Timeline
    renderExperienceTimeline(data.jobs);

    // 4. Render Projects Grid
    renderProjectsGrid(data.projects, 'all');

    // Refresh icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function renderSkillsList(skills, categoryFilter) {
    if (!dom.skillsGrid) return;
    dom.skillsGrid.innerHTML = '';

    const filtered = categoryFilter === 'all' 
        ? skills 
        : skills.filter(s => s.category === categoryFilter);

    if (filtered.length === 0) {
        dom.skillsGrid.innerHTML = '<p class="text-muted text-center" style="grid-column: 1/-1">No skills found in this category.</p>';
        return;
    }

    filtered.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'skill-progress-card';
        card.innerHTML = `
            <div class="skill-info">
                <div class="skill-name-wrap">
                    <i data-lucide="code" class="skill-icon"></i>
                    <span>${skill.name}</span>
                </div>
                <span class="skill-percentage">${skill.percentage}%</span>
            </div>
            <div class="skill-track">
                <div class="skill-fill" style="width: ${skill.percentage}%"></div>
            </div>
        `;
        dom.skillsGrid.appendChild(card);
    });
}

function renderExperienceTimeline(jobs) {
    if (!dom.experienceTimeline) return;
    dom.experienceTimeline.innerHTML = '';

    if (jobs.length === 0) {
        dom.experienceTimeline.innerHTML = '<p class="text-muted">No experience history entered.</p>';
        return;
    }

    jobs.forEach(job => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-card">
                <div class="timeline-header">
                    <div class="job-title-wrap">
                        <h3>${job.title}</h3>
                        <span class="job-company">${job.company}</span>
                    </div>
                    <span class="job-period">${job.period}</span>
                </div>
                <p class="job-desc">${job.description.replace(/\n/g, '<br>')}</p>
            </div>
        `;
        dom.experienceTimeline.appendChild(item);
    });
}

function renderProjectsGrid(projects, filterCategory) {
    if (!dom.projectsGrid) return;
    dom.projectsGrid.innerHTML = '';

    const filtered = filterCategory === 'all'
        ? projects
        : projects.filter(p => p.category === filterCategory);

    if (filtered.length === 0) {
        dom.projectsGrid.innerHTML = '<p class="text-muted text-center" style="grid-column: 1/-1">No projects found in this category.</p>';
        return;
    }

    filtered.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        // Render tags
        const tagsHtml = project.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
        
        // Links check
        let linksHtml = '';
        if (project.githubLink && project.githubLink !== '#') {
            linksHtml += `<a href="${project.githubLink}" target="_blank" class="project-link-btn"><i data-lucide="github"></i> Code</a>`;
        }
        if (project.liveLink && project.liveLink !== '#') {
            linksHtml += `<a href="${project.liveLink}" target="_blank" class="project-link-btn"><i data-lucide="external-link"></i> Live Demo</a>`;
        }
        if (linksHtml === '') {
            linksHtml = `<span class="text-muted" style="font-size:0.8rem">Private Repository</span>`;
        }

        card.innerHTML = `
            <div class="project-image-wrap">
                <i data-lucide="folder" class="project-placeholder-icon"></i>
            </div>
            <div class="project-info">
                <div class="project-tags">${tagsHtml}</div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-links">${linksHtml}</div>
            </div>
        `;
        dom.projectsGrid.appendChild(card);
    });
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Theme Switcher
    if (dom.themeToggleBtn) {
        dom.themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // Scroll Progress
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (dom.scrollProgress) {
            dom.scrollProgress.style.width = scrolled + '%';
        }

        // Active Section Scroll Highlight
        let currentSectionId = '';
        dom.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        dom.desktopNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Menu
    if (dom.mobileMenuBtn && dom.mobileMenu) {
        dom.mobileMenuBtn.addEventListener('click', () => {
            dom.mobileMenu.classList.add('open');
        });
    }
    if (dom.mobileMenuCloseBtn && dom.mobileMenu) {
        dom.mobileMenuCloseBtn.addEventListener('click', () => {
            dom.mobileMenu.classList.remove('open');
        });
    }
    dom.mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (dom.mobileMenu) dom.mobileMenu.classList.remove('open');
        });
    });

    // Skills Tab Filter Interaction
    dom.skillsTabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            dom.skillsTabBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            const category = e.currentTarget.getAttribute('data-category');
            renderSkillsList(portfolioData.skills, category);
        });
    });

    // Projects Category Interaction
    dom.projectsFilterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            dom.projectsFilterBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            const category = e.currentTarget.getAttribute('data-filter');
            renderProjectsGrid(portfolioData.projects, category);
        });
    });

    // Contact Form Submit Handler
    if (dom.contactForm) {
        dom.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Perform fake validation/submission delay
            const submitBtn = dom.contactForm.querySelector('.submit-btn');
            const btnSpan = submitBtn.querySelector('span');
            const originalText = btnSpan.textContent;

            btnSpan.textContent = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Open Success modal
                if (dom.successModal) dom.successModal.classList.add('open');
                dom.contactForm.reset();
                btnSpan.textContent = originalText;
                submitBtn.disabled = false;
            }, 1200);
        });
    }

    // Modal close
    if (dom.closeModalBtn && dom.successModal) {
        dom.closeModalBtn.addEventListener('click', () => {
            dom.successModal.classList.remove('open');
        });
        dom.successModal.addEventListener('click', (e) => {
            if (e.target === dom.successModal) {
                dom.successModal.classList.remove('open');
            }
        });
    }

    // --- Customizer Control Actions ---
    if (dom.customizerToggle && dom.customizerDrawer) {
        dom.customizerToggle.addEventListener('click', () => {
            dom.customizerDrawer.classList.add('open');
        });
    }
    if (dom.customizerClose && dom.customizerDrawer) {
        dom.customizerClose.addEventListener('click', () => {
            dom.customizerDrawer.classList.remove('open');
        });
        dom.customizerDrawer.addEventListener('click', (e) => {
            if (e.target === dom.customizerDrawer) {
                dom.customizerDrawer.classList.remove('open');
            }
        });
    }

    // Customizer Inner Tab Selection
    dom.customizerTabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            dom.customizerTabBtns.forEach(b => b.classList.remove('active'));
            dom.customizerPanels.forEach(p => p.classList.remove('active'));

            e.currentTarget.classList.add('active');
            const targetPanelId = e.currentTarget.getAttribute('data-panel');
            const targetPanel = document.getElementById(targetPanelId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    // Customizer Item Add Button Hooks
    if (dom.addSkillBtn) {
        dom.addSkillBtn.addEventListener('click', () => {
            addSkillItemForm("", "frontend", 80);
        });
    }
    if (dom.addJobBtn) {
        dom.addJobBtn.addEventListener('click', () => {
            addJobItemForm("Software Developer", "Company Name", "Year - Year", "Description of your duties...");
        });
    }
    if (dom.addProjectBtn) {
        dom.addProjectBtn.addEventListener('click', () => {
            addProjectItemForm("My New Project", "fullstack", "Project brief summary...", "HTML, CSS, JS", "#", "#");
        });
    }

    // Apply Live Changes Click
    if (dom.applyCustomizerBtn) {
        dom.applyCustomizerBtn.addEventListener('click', () => {
            applyCustomizerChanges();
        });
    }

    // Export Configuration Data Click
    if (dom.exportCustomizerBtn) {
        dom.exportCustomizerBtn.addEventListener('click', () => {
            exportConfiguration();
        });
    }
}

// --- Particles Canvas Simulation ---
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    const maxParticles = 60;
    const connectionDist = 120;
    
    // Mouse coords
    let mouse = { x: null, y: null, radius: 150 };

    // Canvas resizing
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Track mouse
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce check
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

            // Mouse repeller logic
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * force * 1.5;
                    this.y += Math.sin(angle) * force * 1.5;
                }
            }
        }

        draw() {
            // Get current theme values
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.45)' : 'rgba(79, 70, 229, 0.25)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Populate Initial Particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        // Update & draw particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connecting lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectionDist) {
                    const opacity = (1 - dist / connectionDist) * 0.15;
                    ctx.strokeStyle = isDark 
                        ? `rgba(6, 182, 212, ${opacity})`
                        : `rgba(8, 145, 178, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }

            // Draw line to mouse
            if (mouse.x !== null && mouse.y !== null) {
                const dx = particles[i].x - mouse.x;
                const dy = particles[i].y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    const opacity = (1 - dist / mouse.radius) * 0.18;
                    ctx.strokeStyle = isDark
                        ? `rgba(99, 102, 241, ${opacity})`
                        : `rgba(79, 70, 229, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

// --- Customizer Fields Binder & Live Modifiers ---
function populateCustomizerFields(data) {
    if (dom.editName) dom.editName.value = data.name;
    if (dom.editRole) dom.editRole.value = data.role;
    if (dom.editStatus) dom.editStatus.value = data.statusText;
    if (dom.editTagline) dom.editTagline.value = data.tagline;
    if (dom.editLocation) dom.editLocation.value = data.location;
    if (dom.editBio) dom.editBio.value = data.bio;
    if (dom.editEmail) dom.editEmail.value = data.email;
    if (dom.editLinkedin) dom.editLinkedin.value = data.linkedin;
    if (dom.editGithub) dom.editGithub.value = data.github;
    if (dom.editStatsExp) dom.editStatsExp.value = data.stats.experience;
    if (dom.editStatsProj) dom.editStatsProj.value = data.stats.projectsCount;

    // Build skill customizer inputs
    if (dom.editSkillsList) {
        dom.editSkillsList.innerHTML = '';
        data.skills.forEach(skill => {
            addSkillItemForm(skill.name, skill.category, skill.percentage);
        });
    }

    // Build experience customizer inputs
    if (dom.editJobsList) {
        dom.editJobsList.innerHTML = '';
        data.jobs.forEach(job => {
            addJobItemForm(job.title, job.company, job.period, job.description);
        });
    }

    // Build projects customizer inputs
    if (dom.editProjectsList) {
        dom.editProjectsList.innerHTML = '';
        data.projects.forEach(project => {
            addProjectItemForm(project.title, project.category, project.description, project.tags.join(', '), project.githubLink, project.liveLink);
        });
    }

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Dynamic item forms adder helpers
function addSkillItemForm(name, category, percentage) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'edit-card-item skill-item-row';
    itemDiv.innerHTML = `
        <button class="delete-item-btn" onclick="this.parentElement.remove()" aria-label="Delete Skill">
            <i data-lucide="trash-2"></i>
        </button>
        <div class="input-group" style="margin-bottom: 8px">
            <label>Skill Name</label>
            <input type="text" class="input-skill-name" value="${name}" placeholder="e.g. React">
        </div>
        <div class="input-group-row">
            <div class="input-group">
                <label>Category</label>
                <select class="input-skill-category">
                    <option value="frontend" ${category === 'frontend' ? 'selected' : ''}>Frontend</option>
                    <option value="backend" ${category === 'backend' ? 'selected' : ''}>Backend/Database</option>
                    <option value="tools" ${category === 'tools' ? 'selected' : ''}>Tools & Others</option>
                </select>
            </div>
            <div class="input-group">
                <label>Proficiency (%)</label>
                <input type="number" class="input-skill-percentage" min="1" max="100" value="${percentage}">
            </div>
        </div>
    `;
    dom.editSkillsList.appendChild(itemDiv);
    if (window.lucide) window.lucide.createIcons();
}

function addJobItemForm(title, company, period, description) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'edit-card-item job-item-row';
    itemDiv.innerHTML = `
        <button class="delete-item-btn" onclick="this.parentElement.remove()" aria-label="Delete Job">
            <i data-lucide="trash-2"></i>
        </button>
        <div class="input-group" style="margin-bottom: 8px">
            <label>Job Title</label>
            <input type="text" class="input-job-title" value="${title}" placeholder="e.g. Lead Developer">
        </div>
        <div class="input-group-row" style="margin-bottom: 8px">
            <div class="input-group">
                <label>Company</label>
                <input type="text" class="input-job-company" value="${company}" placeholder="e.g. ACME Corp">
            </div>
            <div class="input-group">
                <label>Period / Time</label>
                <input type="text" class="input-job-period" value="${period}" placeholder="e.g. 2022 - Present">
            </div>
        </div>
        <div class="input-group">
            <label>Role Summary & Accomplishments</label>
            <textarea class="input-job-desc" rows="3" placeholder="Summary...">${description}</textarea>
        </div>
    `;
    dom.editJobsList.appendChild(itemDiv);
    if (window.lucide) window.lucide.createIcons();
}

function addProjectItemForm(title, category, description, tags, githubLink, liveLink) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'edit-card-item project-item-row';
    itemDiv.innerHTML = `
        <button class="delete-item-btn" onclick="this.parentElement.remove()" aria-label="Delete Project">
            <i data-lucide="trash-2"></i>
        </button>
        <div class="input-group-row" style="margin-bottom: 8px">
            <div class="input-group">
                <label>Project Title</label>
                <input type="text" class="input-project-title" value="${title}" placeholder="e.g. Task API">
            </div>
            <div class="input-group">
                <label>Category</label>
                <select class="input-project-category">
                    <option value="fullstack" ${category === 'fullstack' ? 'selected' : ''}>Full Stack</option>
                    <option value="frontend" ${category === 'frontend' ? 'selected' : ''}>Frontend</option>
                    <option value="mobile" ${category === 'mobile' ? 'selected' : ''}>Mobile/Other</option>
                </select>
            </div>
        </div>
        <div class="input-group" style="margin-bottom: 8px">
            <label>Tags (comma separated)</label>
            <input type="text" class="input-project-tags" value="${tags}" placeholder="e.g. React, Node.js, REST API">
        </div>
        <div class="input-group-row" style="margin-bottom: 8px">
            <div class="input-group">
                <label>GitHub Link</label>
                <input type="text" class="input-project-github" value="${githubLink}">
            </div>
            <div class="input-group">
                <label>Live Demo Link</label>
                <input type="text" class="input-project-live" value="${liveLink}">
            </div>
        </div>
        <div class="input-group">
            <label>Project Description</label>
            <textarea class="input-project-desc" rows="2" placeholder="Describe the project...">${description}</textarea>
        </div>
    `;
    dom.editProjectsList.appendChild(itemDiv);
    if (window.lucide) window.lucide.createIcons();
}

// Read inputs and apply modifications
function applyCustomizerChanges() {
    // 1. Base Info
    portfolioData.name = dom.editName.value.trim();
    portfolioData.role = dom.editRole.value.trim();
    portfolioData.statusText = dom.editStatus.value.trim();
    portfolioData.tagline = dom.editTagline.value.trim();
    portfolioData.location = dom.editLocation.value.trim();
    portfolioData.bio = dom.editBio.value;
    portfolioData.email = dom.editEmail.value.trim();
    portfolioData.linkedin = dom.editLinkedin.value.trim();
    portfolioData.github = dom.editGithub.value.trim();
    
    portfolioData.stats.experience = dom.editStatsExp.value.trim();
    portfolioData.stats.projectsCount = dom.editStatsProj.value.trim();

    // 2. Read Skills
    const skillRows = dom.editSkillsList.querySelectorAll('.skill-item-row');
    const newSkills = [];
    skillRows.forEach(row => {
        const nameVal = row.querySelector('.input-skill-name').value.trim();
        const catVal = row.querySelector('.input-skill-category').value;
        const pctVal = parseInt(row.querySelector('.input-skill-percentage').value) || 50;
        if (nameVal) {
            newSkills.push({ name: nameVal, category: catVal, percentage: pctVal });
        }
    });
    portfolioData.skills = newSkills;

    // 3. Read Jobs
    const jobRows = dom.editJobsList.querySelectorAll('.job-item-row');
    const newJobs = [];
    jobRows.forEach(row => {
        const titleVal = row.querySelector('.input-job-title').value.trim();
        const compVal = row.querySelector('.input-job-company').value.trim();
        const perVal = row.querySelector('.input-job-period').value.trim();
        const descVal = row.querySelector('.input-job-desc').value;
        if (titleVal && compVal) {
            newJobs.push({ title: titleVal, company: compVal, period: perVal, description: descVal });
        }
    });
    portfolioData.jobs = newJobs;

    // 4. Read Projects
    const projectRows = dom.editProjectsList.querySelectorAll('.project-item-row');
    const newProjects = [];
    projectRows.forEach(row => {
        const titleVal = row.querySelector('.input-project-title').value.trim();
        const catVal = row.querySelector('.input-project-category').value;
        const tagsVal = row.querySelector('.input-project-tags').value.trim();
        const gitVal = row.querySelector('.input-project-github').value.trim();
        const liveVal = row.querySelector('.input-project-live').value.trim();
        const descVal = row.querySelector('.input-project-desc').value;

        if (titleVal) {
            // Split tags
            const tagsList = tagsVal.split(',').map(t => t.trim()).filter(t => t.length > 0);
            newProjects.push({
                title: titleVal,
                category: catVal,
                description: descVal,
                tags: tagsList,
                githubLink: gitVal,
                liveLink: liveVal
            });
        }
    });
    portfolioData.projects = newProjects;

    // Render Webpage with new values
    renderEportfolio(portfolioData);

    // Reset active filters
    dom.skillsTabBtns.forEach(b => b.classList.remove('active'));
    dom.skillsTabBtns[0].classList.add('active'); // reset filter to 'All'
    
    dom.projectsFilterBtns.forEach(b => b.classList.remove('active'));
    dom.projectsFilterBtns[0].classList.add('active'); // reset filter to 'All'

    // Flash small alert or feedback
    const applyBtn = dom.applyCustomizerBtn;
    const oldText = applyBtn.textContent;
    applyBtn.textContent = 'Changes Applied!';
    applyBtn.style.backgroundColor = '#10b981';
    
    setTimeout(() => {
        applyBtn.textContent = oldText;
        applyBtn.style.backgroundColor = '';
        // Close sidebar
        if (dom.customizerDrawer) dom.customizerDrawer.classList.remove('open');
    }, 1200);
}

// Config Export downloader
function exportConfiguration() {
    // Stringify configuration
    const configString = JSON.stringify(portfolioData, null, 4);
    
    // Create blob and download link
    const blob = new Blob([configString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config.json';
    document.body.appendChild(a);
    a.click();
    
    // Cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
