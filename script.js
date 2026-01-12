// #Image gallery front end project
const images = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboximg = document.querySelector(".lightbox-img");
const closebtn = document.querySelector(".close");
const prevbtn = document.querySelector(".prev");
const nextbtn = document.querySelector(".next");
// / BONUS: IMAGE FILTER TOGGLE
const filterBtn = document.getElementById("filter-btn");
const galleryContainer = document.querySelector(".gallery");
const categoryBtns = document.querySelectorAll(".category-btn");

let currentIndex = 0;

let visibleImages = Array.from(images);

images.forEach((img) => {
    img.addEventListener("click", () => {
        currentIndex = visibleImages.indexOf(img);

        lightbox.style.display = "flex";
        lightboximg.src = img.src;

        document.body.classList.add("lightbox-active");
    })
})

closebtn.addEventListener("click", () => {
    lightbox.style.display = "none";

    document.body.classList.remove("lightbox-active");
})

nextbtn.addEventListener("click", () => {
    currentIndex++;
    if(currentIndex >= visibleImages.length){
        currentIndex = 0;
    }
    lightboximg.src = visibleImages[currentIndex].src;
})

prevbtn.addEventListener("click", () => {
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = visibleImages.length -1;
    }
    lightboximg.src = visibleImages[currentIndex].src;  
})

// KEYBOARD SUPPORT
document.addEventListener("keydown", (e) => {
    if(lightbox.style.display === "flex"){
        if(e.key === "Escape"){
            lightbox.style.display = "none";
            document.body.classList.remove("lightbox-active");
        }

        if(e.key === "ArrowRight"){
            currentIndex++;
            if(currentIndex >= visibleImages.length){
                currentIndex = 0;
            }
            lightboximg.src = visibleImages[currentIndex].src;
        }

        if(e.key === "ArrowLeft"){
            currentIndex--;
            if(currentIndex < 0){
                currentIndex = visibleImages.length -1;
            }
            lightboximg.src = visibleImages[currentIndex].src;
        }
    }
})

filterBtn.addEventListener("click", () => {
    // This line INJECTS the class into the HTML dynamically
    galleryContainer.classList.toggle("vintage");

    // Optional: Change button text based on mode
    if(galleryContainer.classList.contains("vintage")){
        filterBtn.textContent = "Disable Vintage Mode";
    } else {
        filterBtn.textContent = "Enable Vintage Mode";
    }
});

// === CATEGORY FILTER LOGIC ===
categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // 1. Remove 'active' class from all buttons
        categoryBtns.forEach(b => b.classList.remove("active"));
        // 2. Add 'active' class to clicked button
        btn.classList.add("active");
        
        // 3. Get the category value (nature, city, etc.)
        const filterValue = btn.getAttribute("data-filter");

        // 4. Loop through all images and hide/show based on category
        images.forEach(img => {
            const imgCategory = img.getAttribute("data-category");

            if(filterValue === "all" || filterValue === imgCategory){
                img.style.display = "block"; // Show image
            } else {
                img.style.display = "none"; // Hide image
            }
        })
        // We filter the main list to keep only the ones we just showed
        if(filterValue === "all"){
            visibleImages = Array.from(images); // Show all images
        }
        else{
            visibleImages = Array.from(images).filter(img => img.getAttribute("data-category") === filterValue)
        }
    })
})


