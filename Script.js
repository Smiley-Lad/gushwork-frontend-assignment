//Header


const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

if(window.scrollY > 100){
header.classList.add("sticky");
}else{
header.classList.remove("sticky");
}

});


//img gallery

const mainImage = document.querySelector(".hero-main-img img");
const thumbs = document.querySelectorAll(".thumb img");

thumbs.forEach(thumb => {

thumb.addEventListener("click", () => {

mainImage.src = thumb.src;

thumbs.forEach(t => t.classList.remove("active"));
thumb.classList.add("active");

});

});


//FAQ SECTION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

const question = item.querySelector(".faq-question");

question.addEventListener("click", () => {

faqItems.forEach(el => {
if(el !== item){
el.classList.remove("active");
}
});

item.classList.toggle("active");

});

});


//application slider

const slider = document.querySelector(".applications-slider");
const leftBtn = document.querySelector(".app-arrow.left");
const rightBtn = document.querySelector(".app-arrow.right");

if(slider){

rightBtn.addEventListener("click", () => {

slider.scrollBy({
left:350,
behavior:"smooth"
});

});

leftBtn.addEventListener("click", () => {

slider.scrollBy({
left:-350,
behavior:"smooth"
});

});

}

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {

tab.addEventListener("click", () => {

tabs.forEach(t => t.classList.remove("active"));
tab.classList.add("active");

});

});