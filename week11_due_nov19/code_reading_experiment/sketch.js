
/**
 * map, forEach, filter
 */

//amount of times subway was taken over 7 days
 const data = [
  {"Days of Week":"Th","turnstiles Ducked":4,"Morning":1,"Daytime":1,"Nighttime":2},
  {"Days of Week":"Fr","turnstiles Ducked":3,"Morning":0,"Daytime":2,"Nighttime":1},
  {"Days of Week":"Sa","turnstiles Ducked":3,"Morning":1,"Daytime":2,"Nighttime":0},
  {"Days of Week":"Su","turnstiles Ducked":2,"Morning":0,"Daytime":2,"Nighttime":0},
  {"Days of Week":"Mo","turnstiles Ducked":5,"Morning":2,"Daytime":1,"Nighttime":2},
  {"Days of Week":"Tu","turnstiles Ducked":4,"Morning":0,"Daytime":2,"Nighttime":2},
  {"Days of Week":"We","turnstiles Ducked":3,"Morning":0,"Daytime":2,"Nighttime":1}
];
//amount of times subway was taken over 7 days
let turnstilesDucked = [4, 3, 3, 2, 5, 4, 3]
let daysOfWeek = ['Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday']
let timeOfDay = ['Morning', 'Daytime', 'Nighttime']


function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER);
}

  function draw() {
  background('#0a2680');
  
noStroke();
  fill('#ff8a54');
  textSize(48);
  textFont("Arial Narrow");
  text("SUBWAY TRACKER... N due in 4", width / 2, 24);

  fill("#9fc5fb");
  textSize(18);
  text("[weekly log of turnstiles ducked]", width / 2, 72);

  translate(width / 2, 430);
}
  //for in loops reserved for objects
// for(let item in transitData){
//   console.log(item);
// }


Object.keys(transitData).forEach((item, index) => {
  console.log(item);
});

  console.log(typeof transitData);

  transitData.forEach((day, index) => {
    
    console.log(day);
  });

  transitData.TurnstilesDucked.forEach((day, index) => {
    //console.log(`Day ${index + 1}: ${day} number`);
    let size = map(day, min(transitData.TurnstilesDucked), max(TurnstilesDucked), 0, width/4);
    let xPos = map(index, 0, transitData.TurnstilesDucked.length - 1, 0, width - 50);
      circle(xPos, height/2, size);
  });

transitData.daysOfWeek.forEach((day, index) => {
  let xPos = map(index, 0, transitData.daysOfWeek.length - 1, 0, width - 50);
  text(day, xPos, height/2 + 50);
});




// // subway tracker (transit data)

// const data = [
//   {"Days of Week":"Th","turnstiles Ducked":4,"Morning":1,"Daytime":1,"Nighttime":2},
//   {"Days of Week":"Fr","turnstiles Ducked":3,"Morning":0,"Daytime":2,"Nighttime":1},
//   {"Days of Week":"Sa","turnstiles Ducked":3,"Morning":1,"Daytime":2,"Nighttime":0},
//   {"Days of Week":"Su","turnstiles Ducked":2,"Morning":0,"Daytime":2,"Nighttime":0},
//   {"Days of Week":"Mo","turnstiles Ducked":5,"Morning":2,"Daytime":1,"Nighttime":2},
//   {"Days of Week":"Tu","turnstiles Ducked":4,"Morning":0,"Daytime":2,"Nighttime":2},
//   {"Days of Week":"We","turnstiles Ducked":3,"Morning":0,"Daytime":2,"Nighttime":1}
// ];
// //amount of times subway was taken over 7 days
// let turnstilesDucked = [4, 3, 3, 2, 5, 4, 3]
// let daysOfWeek = ['Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday']
// let timeOfDay = ['Morning', 'Daytime', 'Nighttime']

// let transitData = {
//   'Thursday': 4, 
//   'Friday': 3,
//   'Saturday': 3,
//   'Sunday': 2,
//   'Monday': 5,
//   'Tuesday': 4,
//   'Wednesday': 3,
//   'Morning': 4,
//   'Daytime': 12
//   'Nighttime': 8
//   turnstilesDucked: turnstilesDucked,
//   daysOfWeek: daysOfWeek
// };

// function setup() {
//   createCanvas(windowWidth, windowHeight);
//   textFont("Arial Narrow");
//   textAlign(CENTER, CENTER);
// }

// function draw() {
//   background('#2212b4');

//   noStroke();
//   fill('#ff8a54');
//   textSize(48);
//   text("SUBWAY TRACKER... N due in 4", width / 2, 24);

//   fill("#9fc5fb");
//   textSize(18);
//   text("[weekly log of turnstiles ducked]", width / 2, 72);

//   translate(width / 2, 430);
// }


// Object.keys(transitData).forEach((item, index) => {
//   console.log(item);
// });

//   console.log(typeof transitData);

//   transitData.forEach((day, index) => {
    
//     console.log(day);
//   });

//   transitData.turnstilesDucked.forEach((day, index) => {
//     //console.log(`Day ${index + 1}: ${day} number`);
//     let size = map(day, min(transitData.TurnstilesDucked), max(TurnstilesDucked), 0, width/4);
//     let xPos = map(index, 0, transitData.TurnstilesDucked.length - 1, 0, width - 50);
//       circle(xPos, height/2, size);
//   });

// transitData.daysOfWeek.forEach((day, index) => {
//   let xPos = map(index, 0, transitData.daysOfWeek.length - 1, 0, width - 50);
//   text(day, xPos, height/2 + 50);
// });