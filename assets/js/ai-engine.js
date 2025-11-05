// ===== AI ENGINE & FEATURES =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.builder-page')) return;

    // ===== AI PANEL TOGGLE =====
    window.toggleAIPanel = function() {
        const aiPanel = document.getElementById('aiPanel');
        aiPanel.classList.toggle('active');
    };

    window.closeAIPanel = function() {
        const aiPanel = document.getElementById('aiPanel');
        aiPanel.classList.remove('active');
    };

    // ===== AI TABS =====
    const aiTabs = document.querySelectorAll('.ai-tab');
    const aiContents = document.querySelectorAll('.ai-content');

    aiTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const feature = this.getAttribute('data-feature');

            aiTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            aiContents.forEach(c => c.classList.remove('active'));
            document.getElementById(`${feature}-content`).classList.add('active');
        });
    });

    // ===== AI CONTENT GENERATION =====
    window.generateSummary = function() {
        const summaryTextarea = document.getElementById('summary');
        const jobTitle = document.getElementById('jobTitle').value || 'professional';

        // Simulated AI generation (replace with actual API call)
        const summaries = [
            `Results-driven ${jobTitle} with proven expertise in delivering high-impact projects and driving organizational success. Demonstrated ability to lead cross-functional teams, implement innovative solutions, and exceed performance targets. Passionate about leveraging cutting-edge technologies and best practices to create measurable business value.`,
            `Dynamic ${jobTitle} with a track record of excellence in fast-paced environments. Skilled in strategic planning, problem-solving, and stakeholder management. Known for building strong relationships, mentoring team members, and consistently delivering exceptional results that align with business objectives.`,
            `Accomplished ${jobTitle} combining technical expertise with strong leadership capabilities. Experienced in managing complex initiatives from conception to completion while maintaining focus on quality, efficiency, and innovation. Committed to continuous learning and staying ahead of industry trends.`
        ];

        const randomSummary = summaries[Math.floor(Math.random() * summaries.length)];

        // Simulate typing effect
        summaryTextarea.value = '';
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < randomSummary.length) {
                summaryTextarea.value += randomSummary.charAt(i);
                document.getElementById('summaryCount').textContent = summaryTextarea.value.length;
                i++;
            } else {
                clearInterval(typingInterval);
                // Trigger update
                const event = new Event('input', { bubbles: true });
                summaryTextarea.dispatchEvent(event);
                showNotification('AI summary generated successfully!', 'success');
            }
        }, 20);
    };

    window.generateExperienceContent = function(id) {
        const card = document.querySelector(`.entry-card[data-id="${id}"]`);
        if (!card) return;

        const title = card.querySelector('.exp-title').value;
        const company = card.querySelector('.exp-company').value;

        if (!title) {
            showNotification('Please enter a job title first', 'error');
            return;
        }

        // Simulated AI bullet points
        const bulletPoints = [
            `• Led development of key features that improved user engagement by 40% and reduced churn rate by 25%`,
            `• Collaborated with cross-functional teams of 15+ members to deliver projects on time and within budget`,
            `• Implemented automated testing frameworks that increased code coverage from 60% to 95%`,
            `• Mentored junior team members and conducted code reviews to maintain high quality standards`,
            `• Optimized application performance resulting in 50% faster load times and enhanced user experience`
        ];

        const description = bulletPoints.join('
');
        const textarea = card.querySelector('.exp-description');

        textarea.value = description;
        const event = new Event('input', { bubbles: true });
        textarea.dispatchEvent(event);

        showNotification('AI content generated!', 'success');
    };

    // ===== SKILLS SUGGESTION =====
    window.suggestSkills = function() {
        const jobTitle = document.getElementById('jobTitle').value.toLowerCase();
        let suggestedSkills = [];

        // Skill suggestions based on job title
        const skillDatabase = {
            'software engineer': ['JavaScript', 'Python', 'Git', 'Docker', 'AWS', 'React', 'Node.js', 'SQL'],
            'data scientist': ['Python', 'R', 'Machine Learning', 'SQL', 'TensorFlow', 'Pandas', 'Statistics', 'Data Visualization'],
            'product manager': ['Agile', 'JIRA', 'User Research', 'Data Analysis', 'Roadmapping', 'Stakeholder Management', 'SQL', 'A/B Testing'],
            'designer': ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'UI/UX', 'HTML/CSS', 'Design Systems'],
            'marketing': ['SEO', 'Google Analytics', 'Content Marketing', 'Social Media', 'Email Marketing', 'CRM', 'A/B Testing', 'Copywriting'],
            'default': ['Communication', 'Problem Solving', 'Teamwork', 'Leadership', 'Time Management', 'Adaptability', 'Critical Thinking', 'Project Management']
        };

        // Find matching skills
        for (let key in skillDatabase) {
            if (jobTitle.includes(key)) {
                suggestedSkills = skillDatabase[key];
                break;
            }
        }

        if (suggestedSkills.length === 0) {
            suggestedSkills = skillDatabase.default;
        }

        // Show suggestions
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            z-index: 10000;
            max-width: 500px;
            width: 90%;
        `;

        modal.innerHTML = `
            <h3 style="margin-bottom: 1.5rem; color: #1f2937;">Suggested Skills for ${jobTitle || 'your role'}</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem;">
                ${suggestedSkills.map(skill => `
                    <button class="skill-suggest-btn" data-skill="${skill}" style="
                        padding: 0.5rem 1rem;
                        background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
                        border: 1px solid #3b82f6;
                        border-radius: 20px;
                        color: #3b82f6;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s ease;
                    ">${skill}</button>
                `).join('')}
            </div>
            <button onclick="this.parentElement.remove()" style="
                width: 100%;
                padding: 0.75rem;
                background: #6366f1;
                color: white;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
            ">Close</button>
        `;

        document.body.appendChild(modal);

        // Add click handlers
        modal.querySelectorAll('.skill-suggest-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const skill = this.getAttribute('data-skill');
                document.getElementById('skillInput').value = skill;
                addSkill();
                this.style.opacity = '0.5';
                this.style.pointerEvents = 'none';
                this.textContent = skill + ' ✓';
            });
        });

        // Close on background click
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 9999;
        `;
        overlay.addEventListener('click', () => {
            modal.remove();
            overlay.remove();
        });
        document.body.appendChild(overlay);
    };

    // ===== KEYWORD ANALYSIS =====
    window.analyzeKeywords = function() {
        const jobDescription = document.getElementById('jobDescription').value;

        if (!jobDescription.trim()) {
            showNotification('Please paste a job description first', 'error');
            return;
        }

        // Simple keyword extraction (in production, use NLP library)
        const keywords = extractKeywords(jobDescription);
        const resumeText = JSON.stringify(localStorage.getItem('resumeData')).toLowerCase();

        const keywordsResult = document.getElementById('keywordsResult');
        keywordsResult.innerHTML = `
            <div class="keyword-match">
                ${keywords.map(keyword => {
                    const found = resumeText.includes(keyword.toLowerCase());
                    return `
                        <div class="keyword-item ${found ? 'found' : 'missing'}">
                            ${keyword} <i class="fas fa-${found ? 'check' : 'times'}"></i>
                        </div>
                    `;
                }).join('')}
            </div>
            <div class="match-score">
                Match Score: <strong>${calculateMatchScore(keywords, resumeText)}%</strong>
            </div>
        `;

        showNotification('Keyword analysis complete!', 'success');
    };

    function extractKeywords(text) {
        // Common tech and business keywords
        const commonKeywords = [
            'Python', 'JavaScript', 'Java', 'React', 'Node.js', 'AWS', 'Docker', 'Kubernetes',
            'Agile', 'Scrum', 'Leadership', 'Communication', 'Problem Solving', 'Teamwork',
            'SQL', 'MongoDB', 'Git', 'CI/CD', 'REST API', 'Machine Learning', 'Data Analysis'
        ];

        return commonKeywords.filter(keyword =>
            text.toLowerCase().includes(keyword.toLowerCase())
        ).slice(0, 12);
    }

    function calculateMatchScore(keywords, resumeText) {
        const foundKeywords = keywords.filter(keyword =>
            resumeText.includes(keyword.toLowerCase())
        );
        return Math.round((foundKeywords.length / keywords.length) * 100);
    }

    // ===== AI SUGGESTIONS =====
    function generateAISuggestions() {
        const suggestionsList = document.getElementById('suggestionsList');
        const resumeData = JSON.parse(localStorage.getItem('resumeData') || '{}');

        let suggestions = [];

        // Check for missing sections
        if (!resumeData.summary || resumeData.summary.length < 100) {
            suggestions.push({
                title: 'Add Professional Summary',
                description: 'A compelling summary can increase your interview chances by 40%. Use AI to generate one.'
            });
        }

        if (!resumeData.skills || resumeData.skills.length < 5) {
            suggestions.push({
                title: 'Add More Skills',
                description: 'Include at least 8-10 relevant skills to pass ATS filters and showcase your expertise.'
            });
        }

        if (!resumeData.experience || resumeData.experience.length === 0) {
            suggestions.push({
                title: 'Add Work Experience',
                description: 'Experience section is crucial. Include your relevant work history with achievements.'
            });
        }

        if (resumeData.experience && resumeData.experience.length > 0) {
            resumeData.experience.forEach((exp, index) => {
                if (!exp.description || exp.description.length < 50) {
                    suggestions.push({
                        title: `Enhance Experience #${index + 1}`,
                        description: 'Add specific achievements and quantifiable results to make your experience stand out.'
                    });
                }
            });
        }

        if (!resumeData.certifications || resumeData.certifications.length === 0) {
            suggestions.push({
                title: 'Consider Adding Certifications',
                description: 'Certifications demonstrate commitment to professional development and can set you apart.'
            });
        }

        if (suggestions.length > 0) {
            suggestionsList.innerHTML = suggestions.map(suggestion => `
                <div class="suggestion-item">
                    <h5>${suggestion.title}</h5>
                    <p>${suggestion.description}</p>
                </div>
            `).join('');
        } else {
            suggestionsList.innerHTML = '<p class="empty-state">Great job! Your resume looks complete.</p>';
        }
    }

    // Update suggestions periodically
    setInterval(generateAISuggestions, 3000);
    generateAISuggestions();

    // ===== SCORE BREAKDOWN =====
    function updateScoreBreakdown() {
        const resumeData = JSON.parse(localStorage.getItem('resumeData') || '{}');
        const breakdown = document.getElementById('scoreBreakdown');

        const scores = {
            'Personal Info': calculatePersonalScore(resumeData),
            'Summary': calculateSummaryScore(resumeData),
            'Experience': calculateExperienceScore(resumeData),
            'Education': calculateEducationScore(resumeData),
            'Skills': calculateSkillsScore(resumeData)
        };

        breakdown.innerHTML = Object.entries(scores).map(([section, score]) => {
            const status = score >= 80 ? 'good' : score >= 50 ? 'warning' : 'bad';
            return `
                <div class="score-item">
                    ${section}: <span class="${status}">${score}%</span>
                </div>
            `;
        }).join('');
    }

    function calculatePersonalScore(data) {
        let score = 0;
        if (data.personal?.fullName) score += 25;
        if (data.personal?.email) score += 25;
        if (data.personal?.phone) score += 25;
        if (data.personal?.location) score += 25;
        return score;
    }

    function calculateSummaryScore(data) {
        if (!data.summary) return 0;
        if (data.summary.length > 200) return 100;
        if (data.summary.length > 100) return 70;
        return 40;
    }

    function calculateExperienceScore(data) {
        if (!data.experience || data.experience.length === 0) return 0;
        if (data.experience.length >= 2 && data.experience.every(exp => exp.description?.length > 50)) return 100;
        if (data.experience.length >= 1) return 60;
        return 30;
    }

    function calculateEducationScore(data) {
        return data.education && data.education.length > 0 ? 100 : 0;
    }

    function calculateSkillsScore(data) {
        if (!data.skills) return 0;
        const skillCount = data.skills.length;
        if (skillCount >= 10) return 100;
        if (skillCount >= 6) return 70;
        if (skillCount >= 3) return 40;
        return 20;
    }

    setInterval(updateScoreBreakdown, 3000);
    updateScoreBreakdown();
});
