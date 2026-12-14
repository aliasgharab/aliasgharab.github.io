// ===== Project data — edit this list to add or change projects =====
// Rendered in the homepage's Projects section, filterable by skill.
// Skill names should match the spelling in the homepage skills marquee so the
// marquee tags link to a filtered view; tags not in the marquee still work as
// filters in the Projects section.
// Keep each project to at most 3 skills — the ones that best fit embedded /
// systems roles.
// Projects without a url (no public repo) show their status instead of a
// GitHub link, and the card isn't clickable.
const PROJECTS = [
    {
        title: 'lf-qnx',
        url: 'https://github.com/aliasgharab/lf-qnx',
        desc: 'Lingua Franca runtime ported to QNX 8.0, with measured deadlines.',
        img: 'images/projects/lf-qnx.png',
        skills: ['C/C++', 'Operating Systems', 'Linux'],
    },
    {
        title: 'ESP32 Flight Controller',
        url: 'https://github.com/aliasgharab/esp32-flight-controller',
        desc: 'Quadcopter flight controller built from scratch.',
        img: 'images/projects/flight-controller.png',
        skills: ['ESP32', 'FreeRTOS', 'I2C'],
    },
    {
        title: 'Reaction Time Tester',
        url: 'https://github.com/aliasgharab/reaction-time-tester',
        desc: 'LED ring reaction game with joystick and LCD.',
        img: 'images/projects/reaction-tester.png',
        skills: ['C/C++', 'ESP32', 'FreeRTOS'],
    },
    {
        title: 'EMG-Controlled Wheelchair',
        desc: 'Multi-Pi EMG wheelchair: muscle-signal driving, ultrasonic safety, live dashboard.',
        img: 'images/projects/emg-wheelchair.png',
        skills: ['Python', 'Raspberry Pi', 'MQTT'],
    },
];

function skillFilterUrl(skill) {
    return '?skill=' + encodeURIComponent(skill) + '#projects';
}

// Builds one project card. The title link is "stretched" over the whole card
// via CSS, so the card stays fully clickable while the skill tags inside it
// remain their own separate links (nested <a> tags aren't valid HTML).
function renderProjectCard(project, headingLevel) {
    const card = document.createElement('article');
    card.className = 'project-container';

    const info = document.createElement('div');
    info.className = 'project-info';

    const title = document.createElement('h' + (headingLevel || 3)); // h3 under each section's h2
    title.className = 'project-title';
    if (project.url) {
        const titleLink = document.createElement('a');
        titleLink.className = 'project-link';
        titleLink.href = project.url;
        titleLink.target = '_blank';
        titleLink.rel = 'noopener';
        titleLink.textContent = project.title;
        title.appendChild(titleLink);
    } else {
        title.textContent = project.title;
        card.classList.add('no-link');
    }

    const desc = document.createElement('p');
    desc.className = 'project-desc';
    desc.textContent = project.desc;

    const github = document.createElement('span');
    github.className = 'project-github';
    if (project.url) {
        const icon = document.createElement('i');
        icon.className = 'fa-brands fa-github';
        icon.setAttribute('aria-hidden', 'true');
        github.append(icon, ' GitHub');
    } else if (project.status) {
        github.textContent = project.status;
    }

    const tags = document.createElement('div');
    tags.className = 'project-skills';
    project.skills.forEach(function(skill) {
        const tag = document.createElement('a');
        tag.className = 'skill-tag skill-tag-small';
        tag.href = skillFilterUrl(skill);
        tag.textContent = skill;
        tags.appendChild(tag);
    });

    info.append(title, desc, ...((project.url || project.status) ? [github] : []), tags);

    const img = document.createElement('img');
    img.className = 'project-img';
    img.src = project.img;
    img.alt = 'icon for the ' + project.title + ' project';
    img.width = 70;
    img.height = 70;
    img.loading = 'lazy';
    img.decoding = 'async';

    card.append(info, img);
    return card;
}

// ===== Page behaviour =====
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

    // Projects section: full list with skill filter
    const allProjects = document.getElementById('all-projects');
    if (allProjects) {
        const section = document.getElementById('projects');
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
            const url = skill ? skillFilterUrl(skill) : window.location.pathname + '#projects';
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

        // Any skill tag link (marquee or project cards) filters in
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

        // Subtle pop-in for sections/cards as they scroll into view
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
            const revealEls = document.querySelectorAll('section[id], .project-container');
            revealEls.forEach(function(el) { el.classList.add('reveal'); });
            const revealIO = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        revealIO.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });
            revealEls.forEach(function(el) { revealIO.observe(el); });
        }
    }
});