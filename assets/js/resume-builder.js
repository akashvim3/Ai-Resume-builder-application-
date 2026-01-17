// ===== RESUME BUILDER MAIN LOGIC =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.builder-page')) return;

    // Initialize resume data
    let resumeData = {
        personal: {},
        summary: '',
        experience: [],
        education: [],
        skills: [],
        projects: [],
        certifications: []
    };

    // Load saved data from localStorage
    loadResumeData();

    // ===== TAB NAVIGATION =====
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formSections = document.querySelectorAll('.form-section');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.getAttribute('data-section');

            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Update active form section
            formSections.forEach(s => s.classList.remove('active'));
            document.getElementById(`${section}-section`).classList.add('active');
        });
    });

    // ===== PERSONAL INFORMATION =====
    const personalFields = ['fullName', 'jobTitle', 'email', 'phone', 'location', 'linkedin', 'website'];

    personalFields.forEach(field => {
        const input = document.getElementById(field);
        if (input) {
            input.addEventListener('input', function() {
                resumeData.personal[field] = this.value;
                updatePreview();
                saveResumeData();
                updateProgress();
            });
        }
    });

    // ===== PROFESSIONAL SUMMARY =====
    const summaryTextarea = document.getElementById('summary');
    const summaryCount = document.getElementById('summaryCount');

    if (summaryTextarea) {
        summaryTextarea.addEventListener('input', function() {
            resumeData.summary = this.value;
            summaryCount.textContent = this.value.length;
            updatePreview();
            saveResumeData();
            updateProgress();
        });
    }

    // ===== WORK EXPERIENCE =====
    let experienceCount = 0;

    window.addExperience = function() {
        experienceCount++;
        const container = document.getElementById('experienceContainer');
        const experienceCard = document.createElement('div');
        experienceCard.className = 'entry-card';
        experienceCard.setAttribute('data-id', experienceCount);

        experienceCard.innerHTML = `
            <div class="entry-card-header">
                <span class="entry-card-title">Experience #${experienceCount}</span>
                <button class="delete-btn" onclick="deleteExperience(${experienceCount})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
            <div class="form-group">
                <label>Job Title *</label>
                <input type="text" class="exp-title" placeholder="e.g., Senior Software Engineer" required>
            </div>
            <div class="form-group">
                <label>Company *</label>
                <input type="text" class="exp-company" placeholder="e.g., Google Inc.">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month" class="exp-start">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month" class="exp-end">
                </div>
            </div>
            <div class="form-group">
                <label>
                    <input type="checkbox" class="exp-current"> Currently working here
                </label>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="exp-description" rows="4" placeholder="Describe your responsibilities and achievements..."></textarea>
            </div>
            <div class="ai-assist-header">
                <p>Need help writing?</p>
                <button class="ai-btn" onclick="generateExperienceContent(${experienceCount})">
                    <i class="fas fa-magic"></i> AI Generate
                </button>
            </div>
        `;

        container.appendChild(experienceCard);

        // Add event listeners
        experienceCard.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', function() {
                collectExperienceData();
                updatePreview();
                saveResumeData();
                updateProgress();
            });
        });

        // Current position checkbox
        const currentCheckbox = experienceCard.querySelector('.exp-current');
        const endDateInput = experienceCard.querySelector('.exp-end');

        currentCheckbox.addEventListener('change', function() {
            endDateInput.disabled = this.checked;
            if (this.checked) {
                endDateInput.value = '';
            }
            collectExperienceData();
            updatePreview();
        });
    };

    window.deleteExperience = function(id) {
        const card = document.querySelector(`.entry-card[data-id="${id}"]`);
        if (card) {
            card.remove();
            collectExperienceData();
            updatePreview();
            saveResumeData();
            updateProgress();
        }
    };

    function collectExperienceData() {
        resumeData.experience = [];
        document.querySelectorAll('#experienceContainer .entry-card').forEach(card => {
            const exp = {
                title: card.querySelector('.exp-title').value,
                company: card.querySelector('.exp-company').value,
                startDate: card.querySelector('.exp-start').value,
                endDate: card.querySelector('.exp-end').value,
                current: card.querySelector('.exp-current').checked,
                description: card.querySelector('.exp-description').value
            };
            if (exp.title || exp.company) {
                resumeData.experience.push(exp);
            }
        });
    }

    // ===== EDUCATION =====
    let educationCount = 0;

    window.addEducation = function() {
        educationCount++;
        const container = document.getElementById('educationContainer');
        const educationCard = document.createElement('div');
        educationCard.className = 'entry-card';
        educationCard.setAttribute('data-id', educationCount);

        educationCard.innerHTML = `
            <div class="entry-card-header">
                <span class="entry-card-title">Education #${educationCount}</span>
                <button class="delete-btn" onclick="deleteEducation(${educationCount})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
            <div class="form-group">
                <label>Degree *</label>
                <input type="text" class="edu-degree" placeholder="e.g., Bachelor of Science in Computer Science">
            </div>
            <div class="form-group">
                <label>School/University *</label>
                <input type="text" class="edu-school" placeholder="e.g., Stanford University">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month" class="edu-start">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month" class="edu-end">
                </div>
            </div>
            <div class="form-group">
                <label>GPA/Grade (Optional)</label>
                <input type="text" class="edu-gpa" placeholder="e.g., 3.8/4.0">
            </div>
        `;

        container.appendChild(educationCard);

        educationCard.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', function() {
                collectEducationData();
                updatePreview();
                saveResumeData();
                updateProgress();
            });
        });
    };

    window.deleteEducation = function(id) {
        const card = document.querySelector(`#educationContainer .entry-card[data-id="${id}"]`);
        if (card) {
            card.remove();
            collectEducationData();
            updatePreview();
            saveResumeData();
            updateProgress();
        }
    };

    function collectEducationData() {
        resumeData.education = [];
        document.querySelectorAll('#educationContainer .entry-card').forEach(card => {
            const edu = {
                degree: card.querySelector('.edu-degree').value,
                school: card.querySelector('.edu-school').value,
                startDate: card.querySelector('.edu-start').value,
                endDate: card.querySelector('.edu-end').value,
                gpa: card.querySelector('.edu-gpa').value
            };
            if (edu.degree || edu.school) {
                resumeData.education.push(edu);
            }
        });
    }

    // ===== SKILLS =====
    window.addSkill = function() {
        const skillInput = document.getElementById('skillInput');
        const skill = skillInput.value.trim();

        if (skill && !resumeData.skills.includes(skill)) {
            resumeData.skills.push(skill);
            renderSkills();
            updatePreview();
            saveResumeData();
            updateProgress();
            skillInput.value = '';
        }
    };

    // Allow Enter key to add skill
    const skillInput = document.getElementById('skillInput');
    if (skillInput) {
        skillInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
            }
        });
    }

    window.removeSkill = function(skill) {
        resumeData.skills = resumeData.skills.filter(s => s !== skill);
        renderSkills();
        updatePreview();
        saveResumeData();
        updateProgress();
    };

    function renderSkills() {
        const container = document.getElementById('skillsContainer');
        container.innerHTML = '';

        resumeData.skills.forEach(skill => {
            const skillTag = document.createElement('div');
            skillTag.className = 'skill-tag';
            skillTag.innerHTML = `
                ${skill}
                <button onclick="removeSkill('${skill}')">×</button>
            `;
            container.appendChild(skillTag);
        });
    }

    // ===== PROJECTS =====
    let projectCount = 0;

    window.addProject = function() {
        projectCount++;
        const container = document.getElementById('projectsContainer');
        const projectCard = document.createElement('div');
        projectCard.className = 'entry-card';
        projectCard.setAttribute('data-id', projectCount);

        projectCard.innerHTML = `
            <div class="entry-card-header">
                <span class="entry-card-title">Project #${projectCount}</span>
                <button class="delete-btn" onclick="deleteProject(${projectCount})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
            <div class="form-group">
                <label>Project Name *</label>
                <input type="text" class="proj-name" placeholder="e.g., E-commerce Platform">
            </div>
            <div class="form-group">
                <label>Technologies Used</label>
                <input type="text" class="proj-tech" placeholder="e.g., React, Node.js, MongoDB">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="proj-description" rows="4" placeholder="Describe the project and your role..."></textarea>
            </div>
            <div class="form-group">
                <label>Project URL (Optional)</label>
                <input type="url" class="proj-url" placeholder="https://project-demo.com">
            </div>
        `;

        container.appendChild(projectCard);

        projectCard.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', function() {
                collectProjectsData();
                updatePreview();
                saveResumeData();
                updateProgress();
            });
        });
    };

    window.deleteProject = function(id) {
        const card = document.querySelector(`#projectsContainer .entry-card[data-id="${id}"]`);
        if (card) {
            card.remove();
            collectProjectsData();
            updatePreview();
            saveResumeData();
            updateProgress();
        }
    };

    function collectProjectsData() {
        resumeData.projects = [];
        document.querySelectorAll('#projectsContainer .entry-card').forEach(card => {
            const proj = {
                name: card.querySelector('.proj-name').value,
                technologies: card.querySelector('.proj-tech').value,
                description: card.querySelector('.proj-description').value,
                url: card.querySelector('.proj-url').value
            };
            if (proj.name) {
                resumeData.projects.push(proj);
            }
        });
    }

    // ===== CERTIFICATIONS =====
    let certificationCount = 0;

    window.addCertification = function() {
        certificationCount++;
        const container = document.getElementById('certificationsContainer');
        const certCard = document.createElement('div');
        certCard.className = 'entry-card';
        certCard.setAttribute('data-id', certificationCount);

        certCard.innerHTML = `
            <div class="entry-card-header">
                <span class="entry-card-title">Certification #${certificationCount}</span>
                <button class="delete-btn" onclick="deleteCertification(${certificationCount})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
            <div class="form-group">
                <label>Certification Name *</label>
                <input type="text" class="cert-name" placeholder="e.g., AWS Certified Solutions Architect">
            </div>
            <div class="form-group">
                <label>Issuing Organization</label>
                <input type="text" class="cert-org" placeholder="e.g., Amazon Web Services">
            </div>
            <div class="form-group">
                <label>Issue Date</label>
                <input type="month" class="cert-date">
            </div>
            <div class="form-group">
                <label>Credential ID (Optional)</label>
                <input type="text" class="cert-id" placeholder="Certificate ID or URL">
            </div>
        `;

        container.appendChild(certCard);

        certCard.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', function() {
                collectCertificationsData();
                updatePreview();
                saveResumeData();
                updateProgress();
            });
        });
    };

    window.deleteCertification = function(id) {
        const card = document.querySelector(`#certificationsContainer .entry-card[data-id="${id}"]`);
        if (card) {
            card.remove();
            collectCertificationsData();
            updatePreview();
            saveResumeData();
            updateProgress();
        }
    };

    function collectCertificationsData() {
        resumeData.certifications = [];
        document.querySelectorAll('#certificationsContainer .entry-card').forEach(card => {
            const cert = {
                name: card.querySelector('.cert-name').value,
                organization: card.querySelector('.cert-org').value,
                date: card.querySelector('.cert-date').value,
                credentialId: card.querySelector('.cert-id').value
            };
            if (cert.name) {
                resumeData.certifications.push(cert);
            }
        });
    }

    // ===== UPDATE PREVIEW =====
    function updatePreview() {
        // Personal Info
        document.getElementById('preview-name').textContent = resumeData.personal.fullName || 'Your Name';
        document.getElementById('preview-title').textContent = resumeData.personal.jobTitle || 'Professional Title';

        const contactInfo = document.querySelector('.contact-info');
        contactInfo.innerHTML = '';
        if (resumeData.personal.email) {
            contactInfo.innerHTML += `<span>${resumeData.personal.email}</span>`;
        }
        if (resumeData.personal.phone) {
            contactInfo.innerHTML += `<span>${resumeData.personal.phone}</span>`;
        }
        if (resumeData.personal.location) {
            contactInfo.innerHTML += `<span>${resumeData.personal.location}</span>`;
        }

        // Summary
        const summarySection = document.getElementById('preview-summary-section');
        const summaryText = document.getElementById('preview-summary');
        if (resumeData.summary) {
            summarySection.style.display = 'block';
            summaryText.textContent = resumeData.summary;
        } else {
            summarySection.style.display = 'none';
        }

        // Experience
        const experienceSection = document.getElementById('preview-experience-section');
        const experienceContainer = document.getElementById('preview-experience');
        if (resumeData.experience.length > 0) {
            experienceSection.style.display = 'block';
            experienceContainer.innerHTML = resumeData.experience.map(exp => {
                const endDate = exp.current ? 'Present' : formatDate(exp.endDate);
                return `
                    <div class="experience-item">
                        <h4>${exp.title}</h4>
                        <h5>${exp.company}</h5>
                        <p class="experience-date">${formatDate(exp.startDate)} - ${endDate}</p>
                        <p>${exp.description}</p>
                    </div>
                `;
            }).join('');
        } else {
            experienceSection.style.display = 'none';
        }

        // Education
        const educationSection = document.getElementById('preview-education-section');
        const educationContainer = document.getElementById('preview-education');
        if (resumeData.education.length > 0) {
            educationSection.style.display = 'block';
            educationContainer.innerHTML = resumeData.education.map(edu => `
                <div class="education-item">
                    <h4>${edu.degree}</h4>
                    <h5>${edu.school}</h5>
                    <p class="education-date">${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}</p>
                    ${edu.gpa ? `<p>GPA: ${edu.gpa}</p>` : ''}
                </div>
            `).join('');
        } else {
            educationSection.style.display = 'none';
        }

        // Skills
        const skillsSection = document.getElementById('preview-skills-section');
        const skillsGrid = document.getElementById('preview-skills');
        if (resumeData.skills.length > 0) {
            skillsSection.style.display = 'block';
            skillsGrid.innerHTML = resumeData.skills.map(skill =>
                `<span>${skill}</span>`
            ).join('');
        } else {
            skillsSection.style.display = 'none';
        }

        // Projects
        const projectsSection = document.getElementById('preview-projects-section');
        const projectsContainer = document.getElementById('preview-projects');
        if (resumeData.projects.length > 0) {
            projectsSection.style.display = 'block';
            projectsContainer.innerHTML = resumeData.projects.map(proj => `
                <div class="project-item">
                    <h4>${proj.name}</h4>
                    ${proj.technologies ? `<p><strong>Technologies:</strong> ${proj.technologies}</p>` : ''}
                    <p>${proj.description}</p>
                    ${proj.url ? `<p><a href="${proj.url}" target="_blank">${proj.url}</a></p>` : ''}
                </div>
            `).join('');
        } else {
            projectsSection.style.display = 'none';
        }

        // Certifications
        const certificationsSection = document.getElementById('preview-certifications-section');
        const certificationsContainer = document.getElementById('preview-certifications');
        if (resumeData.certifications.length > 0) {
            certificationsSection.style.display = 'block';
            certificationsContainer.innerHTML = resumeData.certifications.map(cert => `
                <div class="education-item">
                    <h4>${cert.name}</h4>
                    <h5>${cert.organization}</h5>
                    <p class="education-date">${formatDate(cert.date)}</p>
                    ${cert.credentialId ? `<p>Credential ID: ${cert.credentialId}</p>` : ''}
                </div>
            `).join('');
        } else {
            certificationsSection.style.display = 'none';
        }

        // Update AI Score
        calculateResumeScore();
    }

    // ===== HELPER FUNCTIONS =====
    function formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString + '-01');
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }

    function updateProgress() {
        let completedFields = 0;
        let totalFields = 7; // Number of main sections

        if (resumeData.personal.fullName && resumeData.personal.email) completedFields++;
        if (resumeData.summary) completedFields++;
        if (resumeData.experience.length > 0) completedFields++;
        if (resumeData.education.length > 0) completedFields++;
        if (resumeData.skills.length > 0) completedFields++;
        if (resumeData.projects.length > 0) completedFields++;
        if (resumeData.certifications.length > 0) completedFields++;

        const percentage = Math.round((completedFields / totalFields) * 100);
        document.getElementById('progressFill').style.width = percentage + '%';
        document.getElementById('progressPercent').textContent = percentage;
    }

    function calculateResumeScore() {
        let score = 0;

        // Personal info (20 points)
        if (resumeData.personal.fullName) score += 5;
        if (resumeData.personal.email) score += 5;
        if (resumeData.personal.phone) score += 5;
        if (resumeData.personal.location) score += 5;

        // Summary (15 points)
        if (resumeData.summary && resumeData.summary.length > 100) score += 15;
        else if (resumeData.summary) score += 8;

        // Experience (25 points)
        if (resumeData.experience.length >= 2) score += 25;
        else if (resumeData.experience.length === 1) score += 15;

        // Education (15 points)
        if (resumeData.education.length > 0) score += 15;

        // Skills (15 points)
        if (resumeData.skills.length >= 8) score += 15;
        else if (resumeData.skills.length >= 5) score += 10;
        else if (resumeData.skills.length > 0) score += 5;

        // Projects (5 points)
        if (resumeData.projects.length > 0) score += 5;

        // Certifications (5 points)
        if (resumeData.certifications.length > 0) score += 5;

        document.getElementById('resumeScore').textContent = score;
        document.getElementById('scoreNumber').textContent = score;

        // Update score circle
        const circle = document.getElementById('scoreCircle');
        if (circle) {
            const circumference = 339.3;
            const offset = circumference - (score / 100) * circumference;
            circle.style.strokeDashoffset = offset;
        }
    }

    // ===== SAVE & LOAD DATA =====
    function saveResumeData() {
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
    }

    function loadResumeData() {
        const saved = localStorage.getItem('resumeData');
        if (saved) {
            resumeData = JSON.parse(saved);

            // Load personal info
            Object.keys(resumeData.personal).forEach(key => {
                const input = document.getElementById(key);
                if (input) input.value = resumeData.personal[key];
            });

            // Load summary
            if (resumeData.summary && summaryTextarea) {
                summaryTextarea.value = resumeData.summary;
                summaryCount.textContent = resumeData.summary.length;
            }

            // Load skills
            if (resumeData.skills) {
                renderSkills();
            }

            updatePreview();
            updateProgress();
        }
    }

    // ===== PREVIEW CONTROLS =====
    window.zoomIn = function() {
        const preview = document.getElementById('resumePreview');
        const currentSize = parseFloat(window.getComputedStyle(preview).fontSize);
        preview.style.fontSize = (currentSize + 1) + 'px';
    };

    window.zoomOut = function() {
        const preview = document.getElementById('resumePreview');
        const currentSize = parseFloat(window.getComputedStyle(preview).fontSize);
        preview.style.fontSize = (currentSize - 1) + 'px';
    };

    window.changeTemplate = function() {
        showNotification('Template customization coming soon!', 'success');
    };

    // ===== SAVE & DOWNLOAD =====
    window.saveResume = function() {
        saveResumeData();
        showNotification('Resume saved successfully!', 'success');
    };

    window.downloadResume = function() {
        const element = document.getElementById('resumePreview');
        const opt = {
            margin: 1,
            filename: 'resume.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        // Generate PDF
        html2pdf().set(opt).from(element).save();
        showNotification('PDF download started!', 'success');
    };

    // Initial load
    addExperience();
    addEducation();
    updatePreview();
    updateProgress();
});
