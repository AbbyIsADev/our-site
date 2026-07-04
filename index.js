import { applyNoise, noiseConfig } from '/our-site/background.js';
import '/our-site/timeline.js';
import { callEmergency } from '/our-site/emergency.js';

applyNoise(noiseConfig);
window.addEventListener('resize', () => applyNoise(noiseConfig));

document.getElementsByClassName('emergency-button')[0].addEventListener('click', callEmergency);