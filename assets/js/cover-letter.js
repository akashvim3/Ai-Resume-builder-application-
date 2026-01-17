// ===== COVER LETTER BUILDER FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.cover-letter-preview')) return;

    let coverLetterData = {
        personal: {},
        company: {},
        content: {}
    };

    // Load saved data
    loadCoverLetterData();

    // Personal Information
    const personalFields = ['cl-fullName', 'cl-email', 'cl-phone', 'cl-address', 'cl-linkedin'];
    personalFields.forEach(field => {
        const input = document.getElementById(field);
        if (input) {
            input.addEventListener('input', function() {
                coverLetterData.personal[field] = this.value;
                updatePreview();
                saveCoverLetterData();
            });
        }
    });

    // Company Information
    const companyFields = ['company-name', 'hiring-manager', 'job-title', 'job-source'];
    companyFields.forEach(field => {
        const input = document.getElementById(field);
        if (input) {
            input.addEventListener('input', function() {
                coverLetterData.company[field] = this.value;
                updatePreview();
                saveCoverLetterData();
            });
        }
    });

    // Content fields
    const contentFields = ['opening-paragraph', 'body-paragraph-1', 'body-paragraph-2', 'closing-paragraph'];
    contentFields.forEach(field => {
        const textarea = document.getElementById(field);
        if (textarea) {
            const countId = field.replace('-paragraph', 'Count');
            const counter = document.getElementById(countId);

            textarea.addEventListener('input', function() {
                coverLetterData.content[field] = this.value;
                if (counter) {
                    counter.textContent = this.value.length;
                }
                updatePreview();
                saveCoverLetterData();
            });
        }
    });

    // Template selection
    const templateOptions = document.querySelectorAll('.template-option');
    templateOptions.forEach(btn => {
        btn.addEventListener('click', function() {
            templateOptions.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const template = this.getAttribute('data-template');
            applyTemplate(template);
        });
    });

    // Update Preview
    function updatePreview() {
        // Personal info
        document.getElementById('preview-cl-name').textContent =
            coverLetterData.personal['cl-fullName'] || 'Your Name';
        document.getElementById('preview-cl-email').textContent =
            coverLetterData.personal['cl-email'] || '';
        document.getElementById('preview-cl-phone').textContent =
            coverLetterData.personal['cl-phone'] || '';
        document.getElementById('preview-cl-address').textContent =
            coverLetterData.personal['cl-address'] || '';
        document.getElementById('preview-cl-linkedin').textContent =
            coverLetterData.personal['cl-linkedin'] || '';

        // Date
        const today = new Date();
        document.getElementById('preview-date').textContent =
            today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

        // Recipient
        const hiringManager = coverLetterData.company['hiring-manager'];
        const companyName = coverLetterData.company['company-name'];

        document.getElementById('preview-hiring-manager').textContent = hiringManager || '';
        document.getElementById('preview-company-name').textContent = companyName || '';

        // Salutation
        const salutation = hiringManager
            ? `Dear ${hiringManager.split(' ')[0] || 'Hiring Manager'},`
            : 'Dear Hiring Manager,';
        document.getElementById('preview-salutation').textContent = salutation;

        // Content
        document.getElementById('preview-opening').textContent =
            coverLetterData.content['opening-paragraph'] || '';
        document.getElementById('preview-body1').textContent =
            coverLetterData.content['body-paragraph-1'] || '';
        document.getElementById('preview-body2').textContent =
            coverLetterData.content['body-paragraph-2'] || '';
        document.getElementById('preview-closing').textContent =
            coverLetterData.content['closing-paragraph'] || '';

        // Signature
        document.getElementById('preview-signature-name').textContent =
            coverLetterData.personal['cl-fullName'] || 'Your Name';
    }

    // AI Generation Functions
    window.generateCoverLetter = function() {
        const jobDescription = document.getElementById('job-description').value;
        const jobTitle = coverLetterData.company['job-title'];
        const companyName = coverLetterData.company['company-name'];

        if (!jobTitle || !companyName) {
            showNotification('Please enter company name and job title first', 'error');
            return;
        }

        showNotification('AI is generating your cover letter...', 'success');

        // Simulate AI generation
        setTimeout(() => {
            const opening = `I am writing to express my strong interest in the ${jobTitle} position at ${companyName}. With my background in [your field] and proven track record of [key achievement], I am confident in my ability to contribute to your team's success.`;

            const body1 = `Throughout my career, I have developed expertise in [key skills relevant to the job]. In my previous role at [Company], I successfully [specific achievement with metrics]. This experience has equipped me with the skills needed to excel in the ${jobTitle} role.`;

            const body2 = `I am particularly drawn to ${companyName} because of [specific reason - company mission, values, or projects]. Your commitment to [specific company initiative] aligns perfectly with my professional values and career goals.`;

            const closing = `Thank you for considering my application. I would welcome the opportunity to discuss how my skills and experience can contribute to ${companyName}'s continued success. I look forward to speaking with you soon.`;

            document.getElementById('opening-paragraph').value = opening;
            document.getElementById('body-paragraph-1').value = body1;
            document.getElementById('body-paragraph-2').value = body2;
            document.getElementById('closing-paragraph').value = closing;

            // Trigger input events
            ['opening-paragraph', 'body-paragraph-1', 'body-paragraph-2', 'closing-paragraph'].forEach(id => {
                const event = new Event('input', { bubbles: true });
                document.getElementById(id).dispatchEvent(event);
            });

            showNotification('Cover letter generated successfully!', 'success');
        }, 2000);
    };

    window.generateOpening = function() {
        const jobTitle = coverLetterData.company['job-title'] || 'the position';
        const companyName = coverLetterData.company['company-name'] || 'your company';

        const opening = `I am excited to apply for the ${jobTitle} position at ${companyName}. With my extensive experience and passion for [your field], I am confident that I would be a valuable addition to your team.`;

        document.getElementById('opening-paragraph').value = opening;
        const event = new Event('input', { bubbles: true });
        document.getElementById('opening-paragraph').dispatchEvent(event);
    };

    window.generateBody1 = function() {
        const body1 = `In my current role, I have successfully [describe key responsibility or achievement]. My experience includes [list relevant skills], which directly aligns with the requirements of this position. I have consistently [mention measurable results or impact].`;

        document.getElementById('body-paragraph-1').value = body1;
        const event = new Event('input', { bubbles: true });
        document.getElementById('body-paragraph-1').dispatchEvent(event);
    };

    window.generateBody2 = function() {
        const companyName = coverLetterData.company['company-name'] || 'your organization';

        const body2 = `What attracts me most to ${companyName} is [mention specific aspect of company culture, mission, or projects]. I admire your company's commitment to [specific initiative or value], and I am eager to contribute my skills to help achieve your goals.`;

        document.getElementById('body-paragraph-2').value = body2;
        const event = new Event('input', { bubbles: true });
        document.getElementById('body-paragraph-2').dispatchEvent(event);
    };

    window.generateClosing = function() {
        const closing = `Thank you for taking the time to review my application. I am enthusiastic about the opportunity to bring my unique skills to your team and would welcome the chance to discuss how I can contribute to your organization's success.`;

        document.getElementById('closing-paragraph').value = closing;
        const event = new Event('input', { bubbles: true });
        document.getElementById('closing-paragraph').dispatchEvent(event);
    };

    window.generateBySection = function() {
        showNotification('Generate each section using the AI buttons', 'success');
    };

    // Import from resume
    window.importResume = function() {
        const resumeData = localStorage.getItem('resumeData');
        if (resumeData) {
            const data = JSON.parse(resumeData);
            if (data.personal) {
                document.getElementById('cl-fullName').value = data.personal.fullName || '';
                document.getElementById('cl-email').value = data.personal.email || '';
                document.getElementById('cl-phone').value = data.personal.phone || '';
                document.getElementById('cl-address').value = data.personal.location || '';
                document.getElementById('cl-linkedin').value = data.personal.linkedin || '';

                // Trigger updates
                personalFields.forEach(field => {
                    const event = new Event('input', { bubbles: true });
                    document.getElementById(field).dispatchEvent(event);
                });

                showNotification('Resume data imported successfully!', 'success');
            }
        } else {
            showNotification('No resume data found. Create a resume first.', 'error');
        }
    };

    // Save & Download
    window.saveCoverLetter = function() {
        saveCoverLetterData();
        showNotification('Cover letter saved successfully!', 'success');
    };

    window.downloadCoverLetter = function() {
        const element = document.querySelector('.cover-letter-preview');
        const opt = {
            margin: 1,
            filename: 'cover-letter.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        // Generate PDF
        html2pdf().set(opt).from(element).save();
        showNotification('PDF download started!', 'success');
    };

    function saveCoverLetterData() {
        localStorage.setItem('coverLetterData', JSON.stringify(coverLetterData));
    }

    function loadCoverLetterData() {
        const saved = localStorage.getItem('coverLetterData');
        if (saved) {
            coverLetterData = JSON.parse(saved);

            // Populate fields
            Object.keys(coverLetterData.personal).forEach(key => {
                const input = document.getElementById(key);
                if (input) input.value = coverLetterData.personal[key];
            });

            Object.keys(coverLetterData.company).forEach(key => {
                const input = document.getElementById(key);
                if (input) input.value = coverLetterData.company[key];
            });

            Object.keys(coverLetterData.content).forEach(key => {
                const textarea = document.getElementById(key);
                if (textarea) textarea.value = coverLetterData.content[key];
            });

            updatePreview();
        }
    }

    function applyTemplate(template) {
        const preview = document.querySelector('.cover-letter-preview');
        preview.className = `cover-letter-preview template-${template}`;
        showNotification(`${template.charAt(0).toUpperCase() + template.slice(1)} template applied!`, 'success');
    }

    // Tips panel
    window.toggleTips = function() {
        document.getElementById('tipsPanel').classList.toggle('active');
    };

    window.closeTips = function() {
        document.getElementById('tipsPanel').classList.remove('active');
    };

    // Initialize
    updatePreview();
});
