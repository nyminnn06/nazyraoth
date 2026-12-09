//For the date and Time  
var days    = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
var months = ["January","February","March","April","May","June","July",
                "August","September","October","November","December"];

function updateClock() {
var now = new Date();
var h = now.getHours();
var m = now.getMinutes();
var ampm = h >= 12 ? "PM" : "AM";
h = h % 12 || 12;
if (m < 10) m = "0" + m;

document.getElementById("date").textContent =
days[now.getDay()] + ", " + now.getDate() + " " +
months[now.getMonth()] + " " + now.getFullYear();
document.getElementById("time").textContent = h + ":" + m + " " + ampm;
}

updateClock();
setInterval(updateClock, 1000);

<!-- End of the Date and Time code -->




// Code to open the AGM 

function openProfile() {
document.getElementById("profileModal").style.display = "flex";
document.querySelector(".profile-scroll").scrollTop = 0;

document.body.style.overflow = "hidden";}

function closeProfile() {
document.getElementById("profileModal").style.display = "none";

document.body.style.overflow = "";}

<!-- End of the AGM code -->



// GALLERY IMAGE POPUP
var galleryImages = document.querySelectorAll(
    ".gallery-box img, .accomplishment-photo img"
);
var currentImage = 0;

// Open Image
galleryImages.forEach(function(image, index) {
image.addEventListener("click", function() {
currentImage = index;

document.getElementById("popupImage").src = image.src;
document.getElementById("galleryPopup").style.display = "flex";
document.body.style.overflow = "hidden";
});
});


// Previous and Next Image
function changeImage(direction) {
currentImage = currentImage + direction;

if (currentImage < 0) {
currentImage = galleryImages.length - 1;
}

if (currentImage >= galleryImages.length) {
currentImage = 0;
}

document.getElementById("popupImage").src =
galleryImages[currentImage].src;
}

// Close Image

function closeImage() {
document.getElementById("galleryPopup").style.display = "none";
document.body.style.overflow = "";
}

// END OF GALLERY IMAGE POPUP





// ACHIEVEMENT POPUP

function openAchievement(modalId) {
    var modal = document.getElementById(modalId);

    if (modal) {
        modal.style.display = "flex";
        modal.querySelector(".achievement-scroll").scrollTop = 0;
        document.body.style.overflow = "hidden";
    }
}

function closeAchievement(modalId) {
    var modal = document.getElementById(modalId);

    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "";
    }
}

// END OF ACHIEVEMENT POPUP