let gif;

function preload() {
  gif = loadImage('simon.gif');
}

const colors = ["#000000", "#eeff00ff", "#58ffb1ff", "#FFFFFF"];

function setup() {
    createCanvas(464, 848);
    frameRate(15);
    saveGif('mySketch', 6); // duration of Gif (6)
}

function draw() {
  background(220);
  // image(gif, 0, 0);
  gif.setFrame(frameCount);
  noStroke();

  var tileW = width/gif.width;
  var tileH = height/gif.height;

  for (var x = 0; x < gif.width; x++) {
    for (var y = 0; y < gif.height; y++) {
      var c = gif.get(x, y);
      var b = brightness(c);
      var b2 = constrain(b, 0, 255, 0, 550);

      var index = Math.floor(map(b2, 0, 90, 0, colors.length-1)); // play around with this value 

      var theColors = colors[index];

      fill(theColors);

      rect(x * tileW, y * tileH, tileW, tileH);
    }
  }
}
