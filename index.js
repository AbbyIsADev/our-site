import { applyNoise, noiseConfig } from '/background.js';
import '/timeline.js';
import { callEmergency } from '/emergency.js';

applyNoise(noiseConfig);
window.addEventListener('resize', () => applyNoise(noiseConfig));

document.getElementsByClassName('emergency-button')[0].addEventListener('click', callEmergency);