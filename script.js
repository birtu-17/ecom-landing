//A function is a box of logic that does a specific task

//ex of function naming "addShoes" starting with the small letter and use camelcase
function greeting() {
  window.onload(alert("welcome to my site"));
}
greeting();
//to target an element in html through js, you can use document.getElementById,document.getElementsByClassName,document.querySelector

const box = document.getElementsByClassName("square");
console.log(box);
box.innerText = "this is new content from js";
const newElement = document.createElement('p')
newElement.innerHTML = "new text"
box.appendChild(newElement);

//Add form for calculation
//How to submit a form in js
//Learn about events in js
//Learn how to do arithmetic cal in js
//