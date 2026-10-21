// Single source of truth for projects — rendered in the homepage's
// Projects section, filterable by skill.
// Skill names should match the spelling in the homepage skills marquee so the
// marquee tags link to a filtered view; tags not in the marquee still work as
// filters in the Projects section.
// Keep each project to at most 3 skills — the ones that best fit embedded /
// systems roles.
// These repos aren't public yet, so the links fall back to the GitHub
// profile for now — swap each url for the real repo URL once pushed.
// Projects without a url (no repo yet) show their status instead of a
// GitHub link, and the card isn't clickable.
const PROJECTS = [
    {
        title: 'ESP32 Flight Controller',
        status: 'In progress',
        desc: 'Quadcopter flight controller built from scratch.',
        img: 'images/projects/flight-controller.png',
        skills: ['ESP32', 'FreeRTOS', 'I2C'],
    },
    {
        title: 'Reaction Time Tester',
        status: 'In progress',
        desc: 'LED ring reaction game with joystick and LCD.',
        img: 'images/projects/reaction-tester.png',
        skills: ['C/C++', 'ESP32', 'FreeRTOS'],
    },
    {
        title: 'Kernel Simulator',
        url: 'https://github.com/aliasgharab',
        desc: 'Simulates interrupts, fork/exec and CPU scheduling.',
        img: 'images/projects/kernel-simulator.png',
        skills: ['C/C++', 'Operating Systems', 'Interrupts'],
    },
    {
        title: '32-bit Microprocessor',
        url: 'https://github.com/aliasgharab',
        desc: 'Microprogrammed CPU: datapath, ALU and control FSM.',
        img: 'images/projects/microprocessor.png',
        skills: ['Computer Architecture', 'Assembly', 'Logisim'],
    },
    {
        title: 'Facebook Shell',
        url: 'https://github.com/aliasgharab',
        desc: 'Text-based social network built on linked lists.',
        img: 'images/projects/facebook-shell.png',
        skills: ['C/C++', 'Linked Lists', 'Memory Management'],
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
        github.innerHTML = '<i class="fa-brands fa-github" aria-hidden="true"></i> GitHub';
    } else {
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

    info.append(title, desc, github, tags);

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
