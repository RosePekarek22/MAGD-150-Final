let gui;
let test = [0,1,2,3,4]
let b;
let b2;
let b3;;
let b4;
let s;
let s2;
let s3;
let s4;
let rand;
let Red0 //= 100;
let Green0 = 220;
let Blue0 = 250;
let lb4 = 80;
let Red1 = 0
let Green1 = 124
let Blue1 = 190
let Red2;
let Green2;
let Blue2;
let Red3;
let Green3;
let Blue3;
let Red4;
let Green4;
let Blue4;

function setup() {
  createCanvas(1000, 1000);
  gui = createGui();
console.log(test);


b = createButton(">", 620, 900, 50, 50);
b2 = createButton("<", 330, 900, 50, 50);
b3 = createButton("Reset", 210, 900, 100, 50);
b4 = createButton("Randomize", 690, 900, 120, 50);

s = createSlider("redSlider", 180, 820, 200, 50, -100, 100);
s2 = createSlider("sizeSlider", 400, 900, 200, 50, -100, 100);
s3 = createSlider("blueSlider", 620, 820, 200, 50, -100, 100);
s4 = createSlider("greenSlider", 400, 820, 200, 50, -100, 100);


//slider styles
s.setStyle({
 fillBg: color(0,0,0),
 strokeBg: color("red"),
 fillTrack: color("red"),
 fillHandle: color("red"),
 fillBgHover: color(0,0,0),
 fillBgActive: color(0,0,0),
 strokeBgHover: color("red"),
 fillTrackHover: color("red"),
 fillHandleHover: color("red"),
 strokeBgActive: color("red"),
 fillTrackActive: color("red"),
 fillHandleActive: color("red"),
 strokeTrack: color("red"),
 strokeTrackHover: color("red"),
 strokeTrackActive: color("red"),
 strokeHandle: color(0,0,0),
 strokeHandleHover: color(0,0,0),
 strokeHandleActive: color(0,0,0),
 });
s4.setStyle({
 fillBg: color(0,0,0),
 strokeBg: color("green"),
 fillTrack: color("green"),
 fillHandle: color("green"),
 fillBgHover: color(0,0,0),
 fillBgActive: color(0,0,0),
 strokeBgHover: color("green"),
 fillTrackHover: color("green"),
 fillHandleHover: color("green"),
 strokeBgActive: color("green"),
 fillTrackActive: color("green"),
 fillHandleActive: color("green"),
 strokeTrack: color("green"),
 strokeTrackHover: color("green"),
 strokeTrackActive: color("green"),
 strokeHandle: color(0,0,0),
 strokeHandleHover: color(0,0,0),
 strokeHandleActive: color(0,0,0),
 });


s3.setStyle({
 fillBg: color(0,0,0),
 strokeBg: color("blue"),
 fillTrack: color("blue"),
 fillHandle: color("blue"),
 fillBgHover: color(0,0,0),
 fillBgActive: color(0,0,0),
 strokeBgHover: color("blue"),
 fillTrackHover: color("blue"),
 fillHandleHover: color("blue"),
 strokeBgActive: color("blue"),
 fillTrackActive: color("blue"),
 fillHandleActive: color("blue"),
 strokeTrack: color("blue"),
 strokeTrackHover: color("blue"),
 strokeTrackActive: color("blue"),
 strokeHandle: color(0,0,0),
 strokeHandleHover: color(0,0,0),
 strokeHandleActive: color(0,0,0),
 });


}
function draw() {
background(10);
drawGui();
frameRate(60);
 setCenter(width/2, height/2.5);


fill(255,255,255,50);
rect(-500,400,1000,200);
if (b3.isPressed) {
 s.val = 0;
 s2.val = 0;
 s3.val = 0;
 s4.val = 0;
}


if (b4.isPressed) {


rand = Math.floor(random(0,test.length));
for (i = 0; i < test.length - rand; i++){
test.unshift(test[4]);
test.pop();
 console.log(test);
}

s.val = 0;
s2.val = 0;
s3.val = 0;
s4.val = 0;

console.log(rand);

 
 
}

if (b.isPressed) {


  
    test.push(test[0]);
 test.shift(test[0]);


s.val = 0;
s2.val = 0;
s3.val = 0;
s4.val = 0;
 }




if (b2.isPressed) {
   test.unshift(test[4]);
 test.pop();
console.log(test);
 s.val = 0;
s2.val = 0;
s3.val = 0;
s4.val = 0;
 }


//Design 1
if(test[0] == 0){
  
Red0 = s.val + 100
Green0 = s4.val  + 220
Blue0 = s3.val + 250




 noStroke();
 fill(Red0, Green0, Blue0, 30);


 polarEllipses(30,10 + s2.val,10,200);


 push();
 fill(Red0, Green0, Blue0,lb4);
 polarEllipses(10,50 + s2.val,50,200);
 pop();


 fill(200,100,150,70);
 polarEllipses(5,100 + s2.val,100,100);
 polarEllipses(8,90 + s2.val,50,250);


 fill(100,220,250,60);
 polarEllipses(8,40,20,100);
 polarEllipses(10,40,40,150);


 fill(250,250,0,70);
 ellipse(0,0,15,15);
 rotate(120)
 polarEllipses(5,10,10,60);
   }


if(test[0] == 1){


Red1 = s.val + 0
Green1 = s4.val + 124
Blue1 =  s3.val + 190


 noStroke();
 push();
 fill(Red1, Green1, Blue1, 100);
 polarEllipses(8, 30, 100 + s2.val, 100);
 fill(0, 124, 190, 100);
 polarTriangles(4, 70, 150);
 rotate(0.8);
 polarTriangles(4, 100, 170);
 pop();


 fill("#FBAF0080");
 polarTriangles(6,40,100);


 fill("#FFD63980");
 polarEllipses(5, 60, 60, 150,);


 fill("#FFA3AF80");
 polarTriangles(20, 20 - s2.val, 250);


 }
if(test[0] == 2){
Red2 = s.val + 200
Green2 = s4.val + 50
Blue2 = s3.val + 100


 polarEllipses(13, 20, 20, 200, function(...args) {
 noStroke();
 fill(args[0]*2, args[0]*3, args[0]*4, 200);
   args[2] = args[0]*5
   args[3] = args[0]*5
   args[4] = args[0]*25
   return args;
   });
 rotate(9.5)
 polarEllipses(13, 20, 20, 200, function(...args) {
 noStroke();
 fill(args[0]*2, args[0]*3, args[0]*4, 200);
   args[2] = args[0]*5
   args[3] = args[0]*5
   args[4] = args[0]*25
   return args;
   });


 rotate(-9.5)
 stroke(255,255,255,50);
 polarLines(20, 50, 350);


 noStroke();
 fill(150,100,200,50);
 polarEllipses(10,100 +s2.val,100,210);




 fill(Red2, Green2, Blue2, 50);
 polarHexagons(6,s2.val + 80,200);
 stroke(200,220,20,50);
 strokeWeight(2);
 polarLines(4,50,200);


 polarEllipses(9, 0, 0, 200, function(...args) {
 noStroke();
 fill(args[0]*3 +s.val, args[0]*4 +s4.val , args[0]*5 +s3.val, 200);
   args[2] = args[0]*3
   args[3] = args[0]*3
   args[4] = args[0]*10
   return args;
   });
 rotate(9.5);
 polarEllipses(9, 0, 0, 200, function(...args) {
 noStroke();
 fill(args[0]*3 +s.val, args[0]*4 +s4.val , args[0]*5 +s3.val, 200);
   args[2] = args[0]*3
   args[3] = args[0]*3
   args[4] = args[0]*10 
   return args;
   });
}
if(test[0] == 3){

 Red3 = s.val + 255;
 Green3 = s4.val + 144;
 Blue3 = s3.val;

noStroke();
fill(255, 255, 255, 70);
polarHexagons(5,100,300);

fill(255, 0, 214, 70);
polarEllipses(6, 200,200, 200);

fill(Red3, Green3, Blue3, 70);
polarEllipses(4,150 + s2.val,150,100);
polarHexagons(15,20,300);

fill(255,255,255,70);
strokeWeight(2);
stroke(255,255,255,90);
polarLines(20,20 + s2.val,250);
}

if(test[0] == 4){
Red4  = 0 + s.val
Green4 = 255 + s4.val
Blue4 = 25 + s3.val
stroke(255);
polarLines(10,20,300);
noStroke();

fill(0, 255, 125,60);
polarEllipses(8,100 + s2.val,100,300);

fill(255,255,255,70);
polarEllipses(10,40 +s2.val,300,20);
polarTriangles(10,20,300);

fill(Red4, Green4, Blue4,60);
polarOctagons(8,100,100);

fill(15, 191, 189, 60);
polarHexagons(6,150,150);

}
 


}
function keyPressed(){
if (keyCode === RIGHT_ARROW) {
test.push(test[0]);
 test.shift(test[0]);


s.val = 0;
s2.val = 0;
s3.val = 0;
s4.val = 0;
} else if (keyCode === LEFT_ARROW){
test.unshift(test[4]);
 test.pop();
 s.val = 0;
s2.val = 0;
s3.val = 0;
s4.val = 0;
}else if (keyCode === ENTER){
rand = Math.floor(random(0,test.length));
for (i = 0; i < test.length - rand; i++){
test.unshift(test[4]);
test.pop();


 s.val = 0;
s2.val = 0;
s3.val = 0;
s4.val = 0;
}
}
}






