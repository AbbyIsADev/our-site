export const noiseConfig = {
    baseFrequency: 0.0025,
    numOctaves: 2,
    opacity: 0.3,
};

export function applyNoise(config) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    const svg = `<svg viewBox='0 0 ${w} ${h}' xmlns='http://www.w3.org/2000/svg'>
        <filter id='noise'>
            <feTurbulence type='fractalNoise' baseFrequency='${config.baseFrequency}' numOctaves='${config.numOctaves}' seed='42' stitchTiles='stitch'/>
        </filter>
        <rect width='100%' height='100%' filter='url(#noise)'/>
    </svg>`;

    const overlay = document.getElementById('noise-overlay');
    overlay.style.backgroundSize = '100% 100%';
    overlay.style.backgroundRepeat = 'no-repeat';
    overlay.style.backgroundColor = 'var(--background-color-alt)';
    overlay.style.mixBlendMode = 'soft-light';
    overlay.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    overlay.style.opacity = config.opacity;
}