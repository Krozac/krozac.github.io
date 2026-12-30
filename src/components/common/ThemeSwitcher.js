import React from 'react';
import { setTheme } from '../../utils/theme';

const ThemeSwitcher = () => (
    <div id="Theme" role="group" aria-label="Choisir le thème">
        <button
            type="button"
            className="theme-control"
            id="theme-clair"
            aria-pressed="false"
            onClick={() => setTheme('light')}
        >
            <span className="radio-box" aria-hidden="true" /> Clair
        </button>
        <button
            type="button"
            className="theme-control radioselected"
            id="theme-sombre"
            aria-pressed="true"
            onClick={() => setTheme('dark')}
        >
            <span className="radio-box" aria-hidden="true" /> Sombre
        </button>
    </div>
);

export default ThemeSwitcher;
