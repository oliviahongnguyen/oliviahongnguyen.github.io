/*
  Assignment 5: Fun with JavaScript
  This file controls the buttons and radio buttons on fancifymytext.html.
*/

function makeTextBigger() {
  const writingBox = document.getElementById("textInput");
  writingBox.style.fontSize = "24pt";
}

function changeTextStyle() {
  const writingBox = document.getElementById("textInput");
  const fancyButton = document.getElementById("fancyStyle");

  if (fancyButton.checked) {
    alert("FancyShmancy mode activated!");
    writingBox.style.fontWeight = "bold";
    writingBox.style.color = "blue";
    writingBox.style.textDecoration = "underline";
  } else {
    alert("Back to BoringBetty mode.");
    writingBox.style.fontWeight = "normal";
    writingBox.style.color = "black";
    writingBox.style.textDecoration = "none";
  }
}

function addMooStyle() {
  const writingBox = document.getElementById("textInput");
  let text = writingBox.value;

  text = text.toUpperCase();

  let sentences = text.split(".");

  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].trim() + "-Moo";
  }

  writingBox.value = sentences.join(".");
}
