import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { simulateTyping } from '../../utils/simulateTyping';

function Home() {
    useEffect(() => {
        simulateTyping('Accueil', 'write-box-content', 40);
    }, []);

    return (
        <section data-page="home" className="page">
            <div className="page-content home">
                <p className="home-kicker">Full Stack · Temps réel · Auto-hébergement</p>
                <h2 className="home-title">
                    Des interfaces qui{' '}
                    <span className="color-green">simulent</span>,{' '}
                    <span className="color-purple">visualisent</span> et{' '}
                    <span className="color-yellow">tournent en prod</span>.
                </h2>
                <p className="home-lead">
                    Je conçois des applications web, logicielles et services backend mêlant{' '}
                    <strong>architecture logicielle</strong>,{' '}
                    <strong>systèmes temps réel</strong> et{' '}
                    <strong>rendu graphique</strong>, jusqu’au déploiement sur mon propre homelab Linux.
                </p>
                <ul className="home-highlights">
                    <li>
                        <strong className="color-green">Rendu &amp; simulations</strong> — Three.js, WebGL, moteurs ECS et outils interactifs.
                    </li>
                    <li>
                        <strong className="color-purple">Backend, applicatif &amp; données</strong> — React, TypeScript, Node.js, Python, PHP, Java, SQL &amp; NoSQL.
                    </li>
                    <li>
                        <strong className="color-yellow">Infrastructure</strong> — Services Docker auto-hébergés sur CENTRAL &amp; SHANGRILA.
                    </li>
                </ul>
                <div className="home-actions">
                    <Link to="/work" className="home-cta color-green">→ Voir les projets</Link>
                    <Link to="/homelab" className="home-cta color-purple">→ Explorer le homelab</Link>
                </div>
            </div>
        </section>
    );
}

export default Home;
