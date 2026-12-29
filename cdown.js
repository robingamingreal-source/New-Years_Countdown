function updateCountdown() {
    const now2 = new Date();

    const day = now2.getDate();        
    const month = now2.getMonth() + 1;  
    const year = now2.getFullYear();

    console.log(`Day: ${day}, Month: ${month}, Year: ${year}`);

    document.getElementById("day").innerText = `Heute ist der ${day}.${month}.${year}`;
    const now = new Date();

    const nextYear = now.getFullYear() + 1;
    const newYear = new Date(nextYear, 0, 1, 0, 0, 0);

    const difference = newYear - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
    if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
        document.getElementById("countdown").style.display = "none";
        document.getElementById("new-year-message").style.display = "block";
         window.location.replace("/ny.html");
    }
}
updateCountdown();
setInterval(updateCountdown, 1000);