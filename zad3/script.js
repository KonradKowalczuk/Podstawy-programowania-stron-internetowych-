document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;

    const themeBtn = document.getElementById('theme-toggle');

    function applyTheme(dark) {
        if (dark) {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }
        themeBtn.setAttribute('aria-pressed', String(dark));
        themeBtn.textContent = dark ? ' Tryb jasny' : ' Tryb ciemny';
    }

    let savedDark = false;
    try {
        savedDark = localStorage.getItem('cv-theme') === 'dark';
    } catch (e) { }
    applyTheme(savedDark);

    themeBtn.addEventListener('click', () => {
        const dark = root.getAttribute('data-theme') !== 'dark';
        applyTheme(dark);
        try {
            localStorage.setItem('cv-theme', dark ? 'dark' : 'light');
        } catch (e) {  }
    });

   
    document.querySelectorAll('.toggle-section').forEach((btn) => {
        btn.addEventListener('click', () => {
            const body = document.getElementById(btn.getAttribute('aria-controls'));
            const willHide = !body.hidden;
            body.hidden = willHide;
            btn.setAttribute('aria-expanded', String(!willHide));
            btn.textContent = willHide ? 'Pokaż' : 'Ukryj';
        });
    });

    const filterBtns = document.querySelectorAll('.filter-btn');
    const skills = document.querySelectorAll('.skill');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            skills.forEach((skill) => {
                skill.hidden = filter !== 'all' && skill.dataset.category !== filter;
            });
        });
    });

    const moreBtn = document.getElementById('more-btn');
    const details = document.getElementById('exp-details');

    moreBtn.addEventListener('click', () => {
        const open = details.hidden;
        details.hidden = !open;
        moreBtn.setAttribute('aria-expanded', String(open));
        moreBtn.textContent = open ? 'Pokaż mniej' : 'Pokaż więcej';
    });
});
