
let x = 0;
let y = 0;
let targetX,targetY, followX=0, followY=0;

let colors = ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'cyan', 'magenta', 'lime'];

let size = 100;
function setup() {
  createCanvas(windowWidth, windowHeight);
 
}

function draw() {
  background(220);
  
  targetX = constrain(mouseX, x, width);
  targetY = constrain(mouseY, y, height);
  followX = lerp(followX, targetX, easing);
  followY = lerp(followY, targetY, easing);
  fill(0,0,255);
  circle(targetX,targetY,size/4);

  let mappedX = map(mouseX, 0, width, 0, colors.length-1);
  let colorIndex = lerp(0, mappedX, easing);
  console.log(colorIndex);

  fill(color(colors[colorIndex]));
  circle(followX,followY,size);

}