import React, { useEffect, useState } from 'react';
import { simulateTyping } from '../../utils/simulateTyping';
import { homelabHosts, homelabPlanned } from '../../datas/homelab';
import '../../styles/Homelab.css';

function Homelab() {
    const [selectedHostId, setSelectedHostId] = useState(homelabHosts[0].id);
    const [selectedServiceName, setSelectedServiceName] = useState(homelabHosts[0].services[0].name);

    const selectedHost = homelabHosts.find((host) => host.id === selectedHostId) || homelabHosts[0];
    const selectedService = selectedHost.services.find((service) => service.name === selectedServiceName)
        || selectedHost.services[0];

    useEffect(() => {
        simulateTyping('Homelab', 'write-box-content', 40);
    }, []);

    useEffect(() => {
        window.dispatchEvent(new CustomEvent('homelab:select', {
            detail: {
                hostId: selectedHost.id,
                serviceName: selectedService.name,
            },
        }));
    }, [selectedHost.id, selectedService.name]);

    const handleSelectHost = (host) => {
        setSelectedHostId(host.id);
        setSelectedServiceName(host.services[0].name);
    };

    return (
        <section data-page="homelab" className="page homelab-page">
            <aside className="homelab-card homelab-selector" aria-label="Sélection des bâtiments et conteneurs">
                <div className="homelab-tabs" role="tablist" aria-label="Hôtes physiques">
                    {homelabHosts.map((host) => {
                        const isActive = host.id === selectedHost.id;
                        return (
                            <button
                                key={host.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={`homelab-tab${isActive ? ' is-active' : ''}`}
                                onClick={() => handleSelectHost(host)}
                            >
                                <span>{host.name}</span>
                                <span className="homelab-tab-ip">{host.ip}</span>
                            </button>
                        );
                    })}
                </div>

                <p className="homelab-host-line">
                    {selectedHost.hostname} · {selectedHost.os} · {selectedHost.runtime}
                </p>

                <div className="homelab-floors" role="list" aria-label={`Conteneurs sur ${selectedHost.name}`}>
                    {selectedHost.services.map((service) => {
                        const isSelected = service.name === selectedService.name;
                        return (
                            <button
                                key={service.name}
                                type="button"
                                className={`homelab-floor${isSelected ? ' is-selected' : ''}`}
                                aria-pressed={isSelected}
                                onClick={() => setSelectedServiceName(service.name)}
                            >
                                <span className="homelab-floor-name">{service.name}</span>
                                <span className="homelab-floor-port">{service.ports[0]}</span>
                            </button>
                        );
                    })}
                </div>
            </aside>

            <aside className="homelab-card homelab-inspector" aria-label="Informations du conteneur" aria-live="polite">
                <div className="homelab-inspector-head">
                    <h2>
                        <span className="color-green">{selectedService.name}</span>
                        {' · '}
                        <span className="color-purple">{selectedHost.name}</span>
                    </h2>
                    <span className="homelab-badge">
                        {selectedService.group} · {selectedService.status}
                    </span>
                </div>

                <p className="homelab-inspector-desc">{selectedService.description}</p>

                <dl className="homelab-inspector-grid">
                    <div>
                        <dt>Image Docker</dt>
                        <dd><code>{selectedService.image}</code></dd>
                    </div>
                    <div>
                        <dt>Ports</dt>
                        <dd><code>{selectedService.ports.join(' · ')}</code></dd>
                    </div>
                    {selectedService.compose && (
                        <div>
                            <dt>Gestion</dt>
                            <dd><code>{selectedService.compose}</code></dd>
                        </div>
                    )}
                </dl>

                <p className="homelab-planned-note">
                    <strong>Prévu :</strong> {homelabPlanned[0].detail}
                </p>
            </aside>
        </section>
    );
}

export default Homelab;
