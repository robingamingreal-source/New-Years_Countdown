function updateCountdown() {
    const now2 = new Date();

    const day = now2.getDate();        
    const month = now2.getMonth() + 1;  
    const year = now2.getFullYear();

    console.log(`Day: ${day}, Month: ${month}, Year: ${year}`);

    document.getElementById("day").innerText = `Heute ist der ${day}.${month}.${year}`;
}
updateCountdown();
setInterval(updateCountdown, 1000);