let classifier;
let video;
let label = "loading image..."
let modelURL = "https://teachablemachine.withgoogle.com/models/Yjmhi7K9P/";

function preload(){
  classifier = ml5.imageClassifier(modelURL + "model.json")
}

function setup () {
  createCanvas(640,520);
  video = createCapture(VIDEO);
  video.size(640,480);
  video.hide();
  classifier.classifyStart(video,gotResult);
}

function gotResult(results){
  label = results[0].label;
}

function draw (){
  background(0)
  image(video,0,0);
  fill(255)
  textSize(32)
  textFont("Arial Narrow");
  textAlign(CENTER);
  text(label,width/2, height-8);
}