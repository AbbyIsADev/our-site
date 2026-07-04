export async function callEmergency() {
    const message = prompt("want to say something? :3");
    if (message === null) return;
    await fetch("https://ntfy.sh/i-love-her-emergency-wake-up", {
        method: "POST",
        body: message || "she pressed the button!! WAKE UP!! :3",
         headers: {
            "Priority": "urgent",
            "Title": "she needs you :3"
        }
    });
    alert("Your love has been called :3 he'll reply soon! <3");
}