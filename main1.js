let recW = 84;
let Cwidth = 840;

let cRad = 30;

let pspeed = 2;

function setup() {
    createCanvas(Cwidth, 500);
}

let lheight
let x = 840;

function createPillar() {
    if (x == 840){    //sets a random height of the green pillars
        lheight = random(0,235);
    }

    // let lheight = random(0,235);
   
    x = x - pspeed;

    if (x < 0){  //Responsible for the movement of pillars
        x = Cwidth;    //As soon as the pillar cross the leftmost point it is sent back to the rightmost point
    } 
    
    
    fill(144, 238, 144); //Light Green
    
    rect(x, 1, recW, lheight); //upper rects
    rect(x, 95 + lheight, recW, 405 - lheight); //lower rects


}

function draw() {
    background(173, 216, 230); //Light Blue
    
    createPillar();
    
    fill(255, 254, 224); //Ligth Yellow
    circle(210, 250, cRad);


}

