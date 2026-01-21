const filterButtons = document.querySelectorAll('.button-wraper button'); //get buttons
const filterableCards = document.querySelectorAll('.article-wraper .card'); //get cards
const searchInput = document.querySelector('#search'); //get search bar

console.log(filterButtons, filterableCards); //debugging

//filter by search
searchInput.addEventListener("input", (e) => { //everytime the input buffer is changed (at every cahracter input, deletetion), activate function
    console.log(e.target.value); //debugging

    const searchCard = e.target.value.toLowerCase(); //make to lower case just in case

    filterableCards.forEach(card => {
        const cardName = card.querySelector('h2').textContent.toLowerCase(); //get titles of card
        if (cardName.includes(searchCard)) { //check if searc bar input is included in the card titles
            card.classList.remove("display-none"); //display if yes
        } else {
            card.classList.add("display-none"); //dont display if no
        }
    });
});

//filter by buttons
const filterCards = e => {
    document.querySelector(".active").classList.remove("active"); //remove active class from other buttons
    e.target.classList.add("active"); //add active class to pressed button

    console.log(e.target); //debugging

    filterableCards.forEach(card => {
        card.classList.add("display-none"); //make all cards display: none

        //check for cards that have the same data name as the button pressed OR if all button is pressed
        if (card.dataset.name === e.target.dataset.name || e.target.dataset.name === "all") {
            card.classList.remove("display-none"); //make them visible
        }
    });

}

filterButtons.forEach(button => button.addEventListener("click", filterCards)); //everytime a button is pressed activate function