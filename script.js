const inputEl = document.querySelector(".slider__input");
const imgEl = document.querySelector(".slider__image");

 
const resizeImage = _.debounce((value) => {
  imgEl.style.width = `${value * 3}px`; 
}, 100);

inputEl.addEventListener("input", (event) => {
  resizeImage(event.target.value);
});




const boxEl = document.getElementById("box");


const moveBox = _.debounce((x, y) => {
  boxEl.style.left = `${x}px`;
  boxEl.style.top = `${y}px`;
}, 100);

document.addEventListener("mousemove", (event) => {
  moveBox(event.clientX, event.clientY);
});

