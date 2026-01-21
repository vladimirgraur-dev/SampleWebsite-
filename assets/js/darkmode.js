//dark/light mode
let darkmode = localStorage.getItem('darkmode'); //get darkmode check from local storage

const enableDarkmode = () => {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode', 'active'); //darkmode active in local storage
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkmode', null); //darkmode not active in local storage
}

//check local storage for dark mode setting and enable or disable accordingly
if (darkmode === "active") {
    enableDarkmode();
}

//function to toggle dark/light mode
function toggleTheme() {
    darkmode = localStorage.getItem('darkmode'); //get darkmode check from local storage
    if (darkmode !== "active") { //check if darkmode check is active
        enableDarkmode();
    } else {
        disableDarkmode();
    }
}