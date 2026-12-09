function removeHtml() {
    if (location.href.includes(".html")) {
        location.href = location.href.replace(".html", "");
    }
}

function jumpToPage(next) {
    switch (next) {
        case true:
            if (lastPage)
                return;
            page++;
            location.href = `index.html?page=${page}`;
            break;
        case false:
            if (page == 0)
                return;
            page--;
            location.href = `index.html?page=${page}`;
            break;
        default:
            throw new DOMException("Type must be a bool.");
    }
}
function goToSection(section) {
    switch (section) {
        case 0:
            location.href = "index.html?page=0";
            break;
        case 1:
            location.href = "projects.html";
            break;
        case 2:
            location.href = "contact.html";
            break;
        case 3:
            location.href = "about.html";
            break;
        default:
            location.href = "error.html";
    }
}