export const homelabHosts = [
    {
        id: 'central',
        name: 'CENTRAL',
        hostname: 'central',
        ip: '192.168.1.15',
        os: 'Debian',
        runtime: 'Docker',
        role: 'Services applicatifs & reverse proxy',
        notes: [
            'MINISTRY occupe les ports HTTP/HTTPS standards (80/443) en tant que reverse proxy NGINX.',
            'Certains services exposent des ports internes non publiés sur l’hôte.'
        ],
        services: [
            {
                name: 'MINISTRY',
                group: 'Reverse Proxy',
                image: 'nginx:stable-alpine',
                ports: ['80 → 80 TCP', '443 → 443 TCP'],
                description: 'Serveur web et reverse proxy.',
                status: 'Actif'
            },
            {
                name: 'BUREAU',
                group: 'Productivité',
                image: 'ghcr.io/plankanban/planka:latest',
                ports: ['1337 → 1337 TCP'],
                description: 'Kanban et gestion de projets.',
                status: 'Actif'
            },
            {
                name: 'RECORDS',
                group: 'Sécurité',
                image: 'vaultwarden/server:latest',
                ports: ['8080 → 80 TCP'],
                description: 'Gestionnaire de mots de passe.',
                status: 'Actif'
            },
            {
                name: 'IDENTITY',
                group: 'Médias',
                image: 'photoprism/photoprism:latest',
                ports: ['Interne 2342 TCP'],
                description: 'Gestion de photos (port interne uniquement).',
                status: 'Actif'
            },
            {
                name: 'RECREATION',
                group: 'Médias',
                image: 'jellyfin/jellyfin:latest',
                ports: ['8096 → 8096 TCP', '8920 → 8920 TCP'],
                description: 'Serveur multimédia.',
                status: 'Actif'
            },
            {
                name: 'RADIO',
                group: 'Médias',
                image: 'deluan/navidrome:latest',
                ports: ['4533 → 4533 TCP'],
                description: 'Streaming musical.',
                status: 'Actif'
            },
            {
                name: 'ASSEMBLY',
                group: 'Communication',
                image: 'teamspeaksystems/teamspeak6-server:latest',
                ports: ['9987 UDP', '30033 TCP'],
                description: 'Serveur vocal TeamSpeak.',
                status: 'Actif'
            },
            {
                name: 'CONTROL',
                group: 'Domotique',
                image: 'home-assistant-home-automation-bridge',
                ports: ['8083 → 8080 TCP'],
                description: 'Pont domotique Home Assistant.',
                status: 'Actif'
            }
        ]
    },
    {
        id: 'shangrila',
        name: 'SHANGRILA',
        hostname: 'shangrila',
        ip: '192.168.1.21',
        os: 'Ubuntu 22.04.4 LTS',
        runtime: 'Docker Engine (APT) & Docker Compose',
        role: 'Inférence IA (SAM) & monitoring (HELPMANN)',
        notes: [
            'Docker Engine installé via APT (/usr/bin/docker, racine /var/lib/docker).',
            'HELPMANN supervise actuellement SHANGRILA uniquement.'
        ],
        services: [
            {
                name: 'SAM',
                group: 'Inférence IA',
                image: 'call_me_maybe_llamacpp-call-me-maybe',
                ports: ['8001 → 8000 TCP'],
                description: 'Service d’inférence IA (Qwen3-1.7B-GGUF, quantification Q4_K_M).',
                status: 'Healthy',
                compose: 'Docker Compose · /docker-data/call_me_maybe_llamacpp'
            },
            {
                name: 'HELPMANN-GRAFANA',
                group: 'HELPMANN · Monitoring',
                image: 'grafana/grafana:latest',
                ports: ['3001 → 3001 TCP'],
                description: 'Tableaux de bord de supervision.',
                status: 'Running',
                compose: 'prometheus-grafana · /docker-data/prometheus-grafana'
            },
            {
                name: 'HELPMANN-PROMETHEUS',
                group: 'HELPMANN · Monitoring',
                image: 'prom/prometheus:latest',
                ports: ['9090 → 9090 TCP'],
                description: 'Collecte des métriques.',
                status: 'Running',
                compose: 'prometheus-grafana · /docker-data/prometheus-grafana'
            },
            {
                name: 'HELPMANN-CADVISOR',
                group: 'HELPMANN · Monitoring',
                image: 'ghcr.io/google/cadvisor:0.62.0',
                ports: ['8081 → 8080 TCP'],
                description: 'Métriques des conteneurs.',
                status: 'Healthy',
                compose: 'prometheus-grafana · /docker-data/prometheus-grafana'
            }
        ]
    }
];

export const homelabPlanned = [
    {
        title: 'Supervision inter-hôtes HELPMANN (prévu)',
        detail: 'Extension future de HELPMANN pour superviser CENTRAL en plus de SHANGRILA. Non encore en place.'
    }
];
