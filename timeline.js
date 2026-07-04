const references = [
    { label: "the time it takes to watch 'Titanic' {times} times!", seconds: 11700 },
    { label: "it takes to listen to the entire Nirvana discography {times} times!", seconds: 7620 },
    { label: "watching {times} Minecraft days pass", seconds: 1200 },
    { label: "the time it takes to blink {times} times thinking of you", seconds: 4 },
    { label: "watching {times} Studio Ghibli movies back to back", seconds: 6480 }
];

function updateTimeline() {
    const elements = document.querySelectorAll('.timeline-replace');
    for (const element of elements) {
        if (!element.dataset.template) {
            element.dataset.template = element.textContent;
            element.dataset.reference_id = Math.floor(Math.random() * references.length);
        }
        let text = element.dataset.template;
        // replace {relationship-start} with time since 6/24/2026 11:57 AM
        const startDate = new Date('2026-06-24T09:57:00Z');
        const now = new Date();
        const diff = now - startDate;
        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        // format as "X days, Y hours, Z minutes, W seconds", omitting any zero values
        const pad = n => String(n).padStart(2, '0');
        let formattedTime = '';
        if (days > 0) {
            formattedTime += `${pad(days)} days, `;
        }
        if (hours > 0) {
            formattedTime += `${pad(hours)} hours, `;
        }
        if (minutes > 0) {
            formattedTime += `${pad(minutes)} minutes, `;
        }
        if (seconds > 0) {
            formattedTime += `${pad(seconds)} seconds`;
        }
        // remove trailing comma and space
        formattedTime = formattedTime.replace(/, $/, '');
        text = text.replace('{relationship-start}', formattedTime);

        // replace {relationship-duration-comparison} with funny comparison of relationship duration to other things
        const ref = references[element.dataset.reference_id];
        const count = Math.floor(totalSeconds / ref.seconds);
        const content = ref.label.replace('{times}', count.toLocaleString());
        text = text.replace('{relationship-duration-comparison}', content);
        element.textContent = text;
    }
}

updateTimeline();
setInterval(updateTimeline, 1000);