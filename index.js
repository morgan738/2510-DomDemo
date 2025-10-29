//const h1 = document.querySelector("h1");

/* setTimeout(() => {
  console.log("hello world");
  h1.innerHTML = 0;
}, 3000); */

/* setInterval(() => {
  h1.textContent = h1.textContent * 1 + 1;
}, 1000);
 */
/////////////////////////////////////////////////
/* const ul = document.querySelector("ul");
const data = [1, 2, 3];

function render() {
  const html = data
    .map((ele) => {
      return `<li>${ele}</li>`;
    })
    .join("");
  //console.log(html);
  ul.innerHTML = html;
}

render();

const i = setInterval(() => {
  //generate random num between 1 - 10
  const rnd = Math.ceil(Math.random() * 10);
  data.push(rnd);
  render();
  if (data.length === 10) {
    clearInterval(i);
  }
}, 1000);
 */
/////////////////////////////////////////////////

const container = document.querySelector(".container");
const colors = ["red", "blue", "green"];
const sizes = ["sm", "md", "lg"];

function randomShape() {
  const colorIdx = Math.floor(Math.random() * colors.length);
  const sizeIdx = Math.floor(Math.random() * sizes.length);

  const shape = {
    color: colors[colorIdx],
    size: sizes[sizeIdx],
  };
  return shape;
}

const shapes = [randomShape(), randomShape()];
//console.log(shapes);

function render() {
  const html = shapes
    .map((shape) => {
      return `<div class='${shape.color} ${shape.size}'></div>`;
    })
    .join("");
  //console.log(html);
  container.innerHTML = html;
}

render();

let i = setInterval(() => {
  const newShape = randomShape();
  shapes.push(newShape);
  render();
  /* if (shapes.length === 20) {
    clearInterval(i);
  } */
}, 500);

const startButton = document.querySelector(".startButton");
const stopButton = document.querySelector(".stopButton");

startButton.addEventListener("click", () => {
  i = setInterval(() => {
    const newShape = randomShape();
    shapes.push(newShape);
    render();
  }, 500);
});

stopButton.addEventListener("click", () => {
  clearInterval(i);
});
