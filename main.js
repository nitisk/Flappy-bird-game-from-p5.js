let recW = 84;
let width = 840;

let cRad = 30;

let x = 840; //gap b/w each pillar is 2.5 times the widht of the pillar i.e 210 pixels.
let x1 = 1060;
let x2 = 1270;
let x3 = 1480;
// let x4 = 1690;
let pspeed = 2;

let y = 210;
let g = 0.15; //acceleration due to gravity
let cspeed = 0; //initial velocity should be zero

let lheight
let l1
let l2
let l3
// let l4



function setup() {
    createCanvas(width, 500);
}

function createPillar() {
    
    if (x == 840){    //sets a random height of the green pillars
        lheight = random(50,235);
    }

    if (x1 == 1060){    //sets a random height of the green pillars
        l1 = random(50,235);
    }

    if (x2 == 1270){    //sets a random height of the green pillars
        l2 = random(50,235);
    }

    if (x3 == 1480){    //sets a random height of the green pillars
        l3 = random(50,235);
    }

    // if (x4 == 1690){    //sets a random height of the green pillars
    //     l4 = random(0,235);
    // }




    // let lheight = random(0,235);
   
    x = x - pspeed;         //position of pillars is decreased at constant rate to give speed
    x1 = x1 - pspeed;
    x2 = x2 - pspeed;
    x3 = x3 - pspeed;
    // x4 = x4 - pspeed

    if (x < 0){  //Responsible for the movement of pillars
        x = width;    //As soon as the pillar cross the leftmost point it is sent back to the rightmost point
    } 

    if (x1 < 0){  //Responsible for the movement of pillars
        x1 = width;    //As soon as the pillar cross the leftmost point it is sent back to the rightmost point
    }

    if (x2 < 0){  //Responsible for the movement of pillars
        x2 = width;    //As soon as the pillar cross the leftmost point it is sent back to the rightmost point
    }

    if (x3 < 0){  //Responsible for the movement of pillars
        x3 = width;    //As soon as the pillar cross the leftmost point it is sent back to the rightmost point
    }
    
    // if (x4 < 0){  //Responsible for the movement of pillars
    //     x4 = width;    //As soon as the pillar cross the leftmost point it is sent back to the rightmost point
    // }
    
    
    fill(144, 238, 144); //Light Green
    rect(x, 1, recW, lheight); //upper rects
    rect(x, 95 + lheight, recW, 405 - lheight); //lower rects

    rect(x1, 1, recW, l1); //upper rects
    rect(x1, 95 + l1, recW, 405 - l1); //lower rects

    rect(x2, 1, recW, l2); //upper rects
    rect(x2, 95 + l2, recW, 405 - l2); //lower rects

    rect(x3, 1, recW, l3); //upper rects
    rect(x3, 95 + l3, recW, 405 - l3); //lower rects

    // rect(x4, 1, recW, l4); //upper rects
    // rect(x4, 95 + l4, recW, 405 - l4); //lower rects

}

function keyPressed() {
    if (keyIsDown(32) || keyIsDown(38)){
        y = y - 50 // pushes 80 pixels up
        cspeed = 0 // initial vel = 0 for restarting the parabolic fall
        g = -0.15
    } else {
        g = 0.15
    }
}

function sprite() {
    fill(255, 254, 197); //Ligth Yellow
    
    
    if (y < 500-cRad/2){ // before touching the ground
        cspeed = cspeed + g;  //increases speed 
        y = y + cspeed;       //increases the ypos 
    } else {            // after touchign the ground    
        cspeed=0;             //resets the initial velocity to zero
        y = 210;              //resets to original position  
    }
    
    circle(250, y, cRad);
}

function draw() {
    background(173, 216, 230); //Light Blue
    
    createPillar();

    sprite();
}


