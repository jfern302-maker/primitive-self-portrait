function setup() {
  createCanvas(windowWidth, windowHeight);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220); // Light gray background

  let faceX = width / 2;
  let faceY = height / 2;
  let faceWidth = width * 0.4;
  let faceHeight = height * 0.6;

  // Head
  fill(255, 220, 170); // Skin color
  stroke(0);
  strokeWeight(2);
  ellipse(faceX, faceY, faceWidth, faceHeight);

  // Eyes
  let eyeWidth = faceWidth * 0.15;
  let eyeHeight = faceHeight * 0.1;
  let eyeOffset = faceWidth * 0.15;
  let eyeY = faceY - faceHeight * 0.15;

  fill(255); // White of the eyes
  ellipse(faceX - eyeOffset, eyeY, eyeWidth, eyeHeight); // Left eye
  ellipse(faceX + eyeOffset, eyeY, eyeWidth, eyeHeight); // Right eye

  // Pupils
  let pupilSize = eyeWidth * 0.5;
  fill(0); // Black pupils
  ellipse(faceX - eyeOffset, eyeY, pupilSize, pupilSize); // Left pupil
  ellipse(faceX + eyeOffset, eyeY, pupilSize, pupilSize); // Right pupil

  // Nose
  let noseWidth = faceWidth * 0.1;
  let noseHeight = faceHeight * 0.2;
  fill(255, 200, 150); // Nose color
  rect(faceX - noseWidth / 2, faceY - noseHeight / 4, noseWidth, noseHeight, 5); // Rounded corners

  // Mouth
  let mouthWidth = faceWidth * 0.25;
  let mouthHeight = faceHeight * 0.1;
  let mouthY = faceY + faceHeight * 0.2;
  noFill();
  arc(faceX, mouthY, mouthWidth, mouthHeight, 0, PI); // Simple smile

  // Ears
  let earWidth = faceWidth * 0.15;
  let earHeight = faceHeight * 0.25;
  let earOffset = faceWidth * 0.25 + earWidth / 2; // Position outside the head

  fill(255, 220, 170); // Skin color for ears
  ellipse(faceX - earOffset, faceY, earWidth, earHeight); // Left ear
  ellipse(faceX + earOffset, faceY, earWidth, earHeight); // Right ear
}
