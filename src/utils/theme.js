export function setTheme(theme) {
    const root = document.documentElement;

    const clair = document.getElementById("theme-clair");
    const sombre = document.getElementById("theme-sombre");

    clair?.classList.remove("radioselected");
    sombre?.classList.remove("radioselected");

    if (theme === "light" || theme === "clair") {
        root.dataset.theme = 'light';
        root.style.setProperty('--c-bg', 'rgb(230, 230, 230)');
        root.style.setProperty('--c-bg-dark', 'rgb(218, 218, 218)');
        root.style.setProperty('--c-white', 'rgb(28, 28, 28)');
        root.style.setProperty('--c-light-gray', 'rgb(72, 72, 72)');
        root.style.setProperty('--c-gray', 'rgb(110, 110, 110)');
        root.style.setProperty('--c-purple', 'rgb(112, 72, 178)');
        root.style.setProperty('--c-yellow', 'rgb(168, 106, 10)');
        root.style.setProperty('--c-green', 'rgb(64, 122, 30)');
        root.style.setProperty('--c-terminal-bg', 'rgb(246, 246, 246)');
        root.style.setProperty('--c-terminal-border', 'rgb(145, 145, 145)');
        root.style.setProperty('--c-card-bg', 'rgb(246 246 246 / 92%)');
        root.style.setProperty('--c-card-inner', 'rgb(234 234 234 / 92%)');
        root.style.setProperty('--c-card-selected', 'rgb(220 234 214 / 95%)');
        root.style.colorScheme = 'light';

        clair?.classList.add("radioselected");
        clair?.setAttribute('aria-pressed', 'true');
        sombre?.setAttribute('aria-pressed', 'false');

        return "Theme changed to light";
    }

    if (theme === "dark" || theme === "sombre") {
        root.dataset.theme = 'dark';
        root.style.setProperty('--c-bg', 'rgb(46, 46, 46)');
        root.style.setProperty('--c-bg-dark', 'rgb(23, 23, 23)');
        root.style.setProperty('--c-white', 'rgb(232, 232, 232)');
        root.style.setProperty('--c-light-gray', 'rgb(190, 190, 190)');
        root.style.setProperty('--c-gray', 'rgb(145, 145, 145)');
        root.style.setProperty('--c-purple', 'rgb(180, 155, 222)');
        root.style.setProperty('--c-yellow', 'rgb(241, 195, 115)');
        root.style.setProperty('--c-green', 'rgb(190, 220, 125)');
        root.style.setProperty('--c-terminal-bg', 'rgb(18, 18, 18)');
        root.style.setProperty('--c-terminal-border', 'rgb(115, 115, 115)');
        root.style.setProperty('--c-card-bg', 'rgb(18 18 18 / 86%)');
        root.style.setProperty('--c-card-inner', 'rgb(26 26 26 / 82%)');
        root.style.setProperty('--c-card-selected', 'rgb(46 46 46 / 95%)');
        root.style.colorScheme = 'dark';

        sombre?.classList.add("radioselected");
        sombre?.setAttribute('aria-pressed', 'true');
        clair?.setAttribute('aria-pressed', 'false');

        return "Theme changed to dark";
    }

    return `Unknown theme: ${theme}`;
}
