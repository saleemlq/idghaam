// List of your HTML files in order
const pages = [
    "page1.html",
    "page2.html",
    "page3.html",
    "page4.html",
    "page5.html",
    "page6.html",
    "page7.html",
    "page8.html",
    "page9.html",
    "page10.html",
    "page11.html",
    "page12.html",
    "page13.html",
    "page14.html",
    "page15.html",
    "page16.html",
    "page17.html",
    "page18.html",
    "page19.html",
    "page20.html",
    "page21.html",
    "page22.html",
    "page23.html",
    "page24.html",
    "page25.html",
    "page26.html",
    "page27.html"
];


// Find current page index
const currentPage = location.pathname.split("/").pop();
let index = pages.indexOf(currentPage);

document.addEventListener("keydown", e => {
    if (e.code === "ArrowRight" || e.code === "Space") {
        // Next page (loop if needed)
        let next = (index + 1) % pages.length;
        window.location.href = pages[next];
    }
    if (e.code === "ArrowLeft") {
        // Back navigation
        history.back();
    }
});