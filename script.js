// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the toggle button and its icon
    const toggleBtn = document.getElementById('darkModeToggle');
    const toggleIcon = toggleBtn.querySelector('i');

    // Check user's saved preference or system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');

    // Function to set theme
    function setTheme(isDark) {
        if (isDark) {
            document.body.classList.add('dark-mode');
            toggleIcon.className = 'fa-solid fa-sun';
            toggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            document.body.classList.remove('dark-mode');
            toggleIcon.className = 'fa-solid fa-moon';
            toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        setTheme(true);
    } else if (savedTheme === 'light') {
        setTheme(false);
    }
    
    // Toggle theme on button click
    toggleBtn.addEventListener('click', function() {
        const isDark = !document.body.classList.contains('dark-mode');
        setTheme(isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // ===== Projects =====
    // Every skill used by at least one project, in first-seen order
    const projectSkills = [];
    PROJECTS.forEach(function(project) {
        project.skills.forEach(function(skill) {
            if (!projectSkills.includes(skill)) projectSkills.push(skill);
        });
    });

    // Homepage: featured cards
    const projectList = document.getElementById('project-list');
    if (projectList) {
        PROJECTS.slice(0, FEATURED_COUNT).forEach(function(project) {
            projectList.appendChild(renderProjectCard(project));
        });
    }

    // Homepage: turn marquee tags into filter links, but only for skills that
    // some project actually uses — otherwise the click would land on an empty page
    document.querySelectorAll('.skills-track .skill-tag').forEach(function(tag) {
        const skill = tag.textContent.trim();
        if (!projectSkills.includes(skill)) return;
        const link = document.createElement('a');
        link.className = 'skill-tag skill-tag-link';
        link.href = skillFilterUrl(skill);
        link.textContent = skill;
        if (tag.hasAttribute('aria-hidden')) {
            link.setAttribute('aria-hidden', 'true');
            link.tabIndex = -1; // duplicate loop copy shouldn't be a second tab stop
        }
        tag.replaceWith(link);
    });

    // All Projects section: full list with skill filter
    const allProjects = document.getElementById('all-projects');
    if (allProjects) {
        const section = document.getElementById('all-projects-section');
        const filterBtn = document.getElementById('filter-toggle');
        const filterLabel = document.getElementById('filter-label');
        const filterMenu = document.getElementById('filter-menu');
        const emptyState = document.getElementById('projects-empty');

        function currentSkill() {
            return new URLSearchParams(window.location.search).get('skill');
        }

        function render() {
            const skill = currentSkill();
            const shown = skill
                ? PROJECTS.filter(function(p) { return p.skills.includes(skill); })
                : PROJECTS;

            allProjects.replaceChildren();
            shown.forEach(function(project) {
                const card = renderProjectCard(project);
                card.querySelectorAll('.skill-tag').forEach(function(tag) {
                    if (tag.textContent === skill) tag.classList.add('active');
                });
                allProjects.appendChild(card);
            });

            emptyState.hidden = shown.length > 0;
            filterLabel.textContent = skill || 'Filter';
            filterBtn.classList.toggle('active', !!skill);
            filterMenu.querySelectorAll('.skill-tag').forEach(function(opt) {
                const optSkill = opt.dataset.skill || null;
                opt.classList.toggle('active', optSkill === skill);
            });
        }

        function setSkill(skill) {
            const url = skill ? skillFilterUrl(skill) : window.location.pathname + '#all-projects-section';
            history.pushState(null, '', url);
            filterMenu.hidden = true;
            filterBtn.setAttribute('aria-expanded', 'false');
            render();
        }

        // Filter menu options: "All" plus every project skill
        const allOpt = document.createElement('button');
        allOpt.className = 'skill-tag';
        allOpt.textContent = 'All';
        filterMenu.appendChild(allOpt);
        projectSkills.slice().sort().forEach(function(skill) {
            const opt = document.createElement('button');
            opt.className = 'skill-tag';
            opt.dataset.skill = skill;
            opt.textContent = skill;
            filterMenu.appendChild(opt);
        });
        filterMenu.addEventListener('click', function(e) {
            const opt = e.target.closest('.skill-tag');
            if (opt) setSkill(opt.dataset.skill || null);
        });

        filterBtn.addEventListener('click', function() {
            filterMenu.hidden = !filterMenu.hidden;
            filterBtn.setAttribute('aria-expanded', String(!filterMenu.hidden));
        });

        document.getElementById('clear-filter').addEventListener('click', function(e) {
            e.preventDefault();
            setSkill(null);
        });

        // Any skill tag link (marquee, featured cards, full list) filters in
        // place and glides down to the list instead of reloading the page
        document.addEventListener('click', function(e) {
            const tag = e.target.closest('a.skill-tag');
            if (!tag) return;
            e.preventDefault();
            setSkill(tag.textContent.trim());
            section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });

        window.addEventListener('popstate', render);
        render();
    }
});