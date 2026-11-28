
/**
 * map, forEach, filter
 */

//amount of times subway was taken over 7 days
let TurnstilesDucked = [4, 3, 3, 2, 5, 4, 3]
let daysOfWeek = ['Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday']

let transitData = {
  'Thursday': 4,
  'Friday': 3,
  'Saturday': 3,
  'Sunday': 2,
  'Monday': 5,
  'Tuesday': 4,
  'Wednesday': 3,
  TurnstilesDucked: TurnstilesDucked,
  daysOfWeek: daysOfWeek
};

const data = [{"Days of Week":"Thursday"," Turnstiles Ducked": 4},
{"Days of Week":"Friday"," Turnstiles Ducked": 3},
{"Days of Week":"Saturday"," Turnstiles Ducked": 3},
{"Days of Week":"Sunday"," Turnstiles Ducked": 2},
{"Days of Week":"Monday"," Turnstiles Ducked": 5},
{"Days of Week":"Tuesday"," Turnstiles Ducked": 4},
{"Days of Week":"Wednesday"," Turnstiles Ducked": 3}]


function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER);
}

  function draw() {
  background('#001c76d8');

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

}
