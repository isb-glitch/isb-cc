/*
* p5.mapper
* https://github.com/jdeboi/p5.mapper
* 
* Jenna deBoisblanc
* jdeboi.com
* 
*/

let pMapper;
let quadMap;
let quadMap2;
let quadMap3;
let quadMap4;
let quadMap5;
let quadMap6;
let quadMap7;

let video;
let video2;
let video3;
let video4;
let video5;
let video6;
let video7;
let isPlaying = false;

let myFont;


function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);

    pMapper = createProjectionMapper(this);

    // p5.js 2.0 removed preload(), so assets are loaded here with callbacks
    loadFont('assets/ARIALN.ttf', (font) => {
        myFont = font;
        textFont(myFont);

    });

    // the video's width/height aren't known until it's loaded, so the
    // quadMap that displays it is created inside this callback. map.json is
    // loaded here too, since pMapper.load() only applies saved calibration
    // to surfaces that already exist.
    video = createVideo(['assets/oregon.MOV'], () => {
        video.hide();
        quadMap = pMapper.createQuadMap(video.width, video.height);
    });
    video2 = createVideo(['assets/jtree.MOV'], () => {
        video2.hide();
        quadMap2 = pMapper.createQuadMap(video2.width, video2.height);
    });
    video3 = createVideo(['assets/tahoe.MOV'], () => {
        video3.hide();
        quadMap3 = pMapper.createQuadMap(video3.width, video3.height);
    });
    video4 = createVideo(['assets/sunset park.MOV'], () => {
        video4.hide();
        quadMap4 = pMapper.createQuadMap(video4.width, video4.height);
    });
    video5 = createVideo(['assets/mt tam.mov'], () => {
        video5.hide();
        quadMap5 = pMapper.createQuadMap(video5.width, video5.height);
    });
    video6 = createVideo(['assets/shark fin.MOV'], () => {
        video6.hide();
        quadMap6 = pMapper.createQuadMap(video6.width, video6.height);
    });
    video7 = createVideo(['assets/manhattan.MOV'], () => {
        video7.hide();
        quadMap7 = pMapper.createQuadMap(video7.width, video7.height);
    });


}


function draw() {
    background('#08063d');

    displayFrameRate();


    
    if (isPlaying && quadMap && quadMap2 && quadMap3 && quadMap4 && quadMap5 && quadMap6) {
        quadMap.displayTexture(video);
        quadMap2.displayTexture(video2);
        quadMap3.displayTexture(video3);
        quadMap4.displayTexture(video4);
        quadMap5.displayTexture(video5);
        quadMap6.displayTexture(video6);
        quadMap7.displayTexture(video7);

        console.log(pMapper.surfaces);
    }
    else if (myFont) {
        fill('#ffffff');
        text("enter gallery here :3", 0, 0);
    }
}

function keyPressed() {
  switch (key) {
    case 'c':
      pMapper.toggleCalibration();
      break;
    case 'f':
      let fs = fullscreen();
      fullscreen(!fs);
      break;
    case "l":
      pMapper.load("maps/map.json");
      break;
    case 'q':
      pMapper.createQuadMap(400,400);
      console.log(pMapper.surfaces);
      break;
    case "s":
      pMapper.save("map.json");
      break;
    }
}

function mousePressed() {
    isPlaying = true;
    video.loop();
    video2.loop();
    video3.loop();
    video4.loop();
    video5.loop();
    video6.loop();
    video7.loop();
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function displayFrameRate() {
    if (!myFont) return; // font hasn't finished loading yet

    fill(255);
    noStroke();
    text(round(frameRate()), -width / 2 + 20, -height / 2 + 20);
}