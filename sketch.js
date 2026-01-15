let handPose;
let video;
let hands = [];

// explosión
let exploded = false;
let explosionParticles = [];

function preload() {
  handPose = ml5.handPose();
}

function setup() {
  createCanvas(640, 480);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  handPose.detectStart(video, gotHands);
}

function draw() {
  image(video, 0, 0, width, height);

  // SI HAY MANO
  if (hands.length > 0) {

    let finger = hands[0].index_finger_tip;
    let thumb = hands[0].thumb_tip;

    let centerX = (finger.x + thumb.x) / 2;
    let centerY = (finger.y + thumb.y) / 2;

    let pinch = dist(finger.x, finger.y, thumb.x, thumb.y);

    // 👉 SI CIERRA COMPLETAMENTE → EXPLOTA
    if (pinch < 40 && !exploded) {
      exploded = true;
      createExplosion(centerX, centerY);
    }

    if (!exploded) {
      fill(0, 255, 0, 200);
      stroke(0);
      strokeWeight(2);
      circle(centerX, centerY, pinch);
    }

  } else {
    exploded = false;
    explosionParticles = [];
  }

  // DIBUJAR EXPLOSIÓN
  if (exploded) {
    for (let p of explosionParticles) {
      fill(0, 255, 0, 200); // verde
      noStroke();
      circle(p.x, p.y, random(15, 30));
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
    }

    explosionParticles = explosionParticles.filter(p => p.life > 0);
  }
}

// CREAR PARTÍCULAS
function createExplosion(x, y) {
  explosionParticles = [];
  for (let i = 0; i < 30; i++) {
    explosionParticles.push({
      x: x,
      y: y,
      vx: random(-8, 8),
      vy: random(-8, 8),
      life: 60
    });
  }
}

// HANDPOSE CALLBACK
function gotHands(results) {
  hands = results;
}
