function updateClock() {
    	let date= new Date();
    	let hours= date.getHours();
   	let minutes= date.getMinutes();
	let seconds= date.getSeconds();

    	hours = (hours < 10) ? "0" + hours : hours;
   	minutes = (minutes < 10) ? "0" + minutes : minutes;
	seconds = (seconds < 10) ? "0" + seconds : seconds;

    	let timeHM =`${hours}:${minutes}`;
	let timeSeconds =`${seconds}`;
   	document.getElementById("txt").innerText= timeHM;
	document.getElementById("txt2").innerText= timeSeconds;
	setTimeout(updateClock, 60000);
    console.log(timeHM);
    if (timeHM === "22:54") {
        let body = document.body;
        console.log("hello");
        body.style.backgroundImage = "url('file:///C:/Users/shiptp03/Downloads/esports%20clock/images/Clock900.png')";
    }
    else if (timeHM === '17:00') {
        // change image
    }
    else if (timeHM === '23:00') {
        // change image
    }
}
updateClock();