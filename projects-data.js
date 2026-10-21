// Single source of truth for projects — rendered twice on the homepage: the
// first FEATURED_COUNT entries up top, and all of them in the filterable
// "All Projects" section at the bottom.
// Skill names should match the spelling in the homepage skills marquee so the
// marquee tags link to a filtered view; tags not in the marquee still work as
// filters in the All Projects section.
const FEATURED_COUNT = 3;

// These three repos aren't public yet, so the links fall back to the
// GitHub profile for now — swap each url for the real repo URL once pushed.
const PROJECTS = [
    {
        title: 'Kernel Simulator',
        url: 'https://github.com/aliasgharab',
        img: 'images/projects/kernel-simulator.png',
        skills: ['C/C++', 'Linux', 'Operating Systems'],
    },
    {
        title: '16-bit Microprocessor',
        url: 'https://github.com/aliasgharab',
        img: 'images/projects/microprocessor.png',
        skills: ['Assembly', 'Logisim', 'Computer Architecture'],
    },
    {
        title: 'Facebook Shell',
        url: 'https://github.com/aliasgharab',
        img: 'images/projects/facebook-shell.png',
        skills: ['C/C++', 'Unit Testing'],
    },
];

function skillFilterUrl(skill) {
    return '?skill=' + encodeURIComponent(skill) + '#all-projects-section';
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
    const titleLink = document.createElement('a');
    titleLink.className = 'project-link';
    titleLink.href = project.url;
    titleLink.target = '_blank';
    titleLink.rel = 'noopener';
    titleLink.textContent = project.title;
    title.appendChild(titleLink);

    const github = document.createElement('span');
    github.className = 'project-github';
    github.innerHTML = '<i class="fa-brands fa-github" aria-hidden="true"></i> GitHub';

    const tags = document.createElement('div');
    tags.className = 'project-skills';
    project.skills.forEach(function(skill) {
        const tag = document.createElement('a');
        tag.className = 'skill-tag skill-tag-small';
        tag.href = skillFilterUrl(skill);
        tag.textContent = skill;
        tags.appendChild(tag);
    });

    info.append(title, github, tags);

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
