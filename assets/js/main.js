function toggleList() {
    var dropdownMenu = document.getElementById('dropdownMenu'); //find the menu
    var openIcon = document.querySelector('.open-icon'); //find icon
    var closeIcon = document.querySelector('.close-icon'); //find icon
    var isOpen = dropdownMenu.classList.toggle('show'); //add/remove class show to menu

    //change icon
    openIcon.style.display = isOpen ? 'none' : 'inline'; //if is open - none - else - inline
    closeIcon.style.display = isOpen ? 'inline' : 'none'; //if is open - inline - else - none
}

//messages
function author_message() {
    alert("Author: Vladimir Graur")
}

function notice_message() {
    alert("All resources used under License of Fair Use and belong to the original authors.\nThe project is non-profitable.")
}

function error_message() {
    alert("Function not implemented yet.")
}