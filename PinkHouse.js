const canvas = document.getElementById('PinkHouse');
const Cherry = canvas.getContext('2d');
const s = 5;

function Act2(x, y, w, h, color){
    Cherry.fillStyle = color;
    Cherry.fillRect(x * s, y * s, w * s, h * s);
}

//Wall
Act2(7,8,6.5,5.6,'#f0c8e8'); //Main Wall
Act2(6.8,8,0.3,6,'#d8a8d0') //Left side wall
Act2(13,8,0.3,6,'#d8a8d0') //Right side wall

//Roof
Act2(8,6,4,1,'#e8b8dd'); //Roof Top
Act2(5,6.5,9,0.2,'#f8e8f8'); //Shadow under roof
Act2(6,7,8,1,'#c888bc'); //Roof Base
Act2(6.1,7,7.9,0.3,'#b870aa'); //Roof Base line

//Door
Act2(9,10.8,2,3,'#d4a066'); //Door
Act2(10.3,11.2,0.3,0.3,'#ffd700'); //Door Knob

//Left Window
Act2(8,9,1,1,'#add8e6'); //Left Window
Act2(7.9,8.9,1.2,1.2,'#885588') //Window Frame
Act2(8,9.4,1,0.15,'#e0f7ff') //horizontal line
Act2(8.45,9,0.15,1,'#e0f7ff'); //Vertical line

//Right Window
Act2(11,9,1,1,'#add8e6'); //Window glass
Act2(10.9,8.9,1.2,1.2,'#885588'); //Window frame
Act2(11,9.4,1,0.15,'#e0f7ff'); //Horizontal line
Act2(11.45,9,0.15,1,'#e0f7ff'); //Vertical line

//Ground
Act2(7.2,13.6,5.8,0.6,'#88cc88'); //Grass
Act2(6.6,14.1,6.9,0.3,'#559955'); //Grass line
Act2(6,13.3,1,0.8,'#66aa66'); //left 
Act2(13.4,13.3,1,0.8,'#66aa66'); //right

//Sun
Act2(14.8,2.2,2.4,2.4,'#ffee88'); //Sun
Act2(14.6,2,2.8,2.8,'#fff2aa'); //extra shine 

//Pinaganda ko na po Sir, ubos oras haha para hindi na siya mukhang minecraft hahaha, pink house na talaga!