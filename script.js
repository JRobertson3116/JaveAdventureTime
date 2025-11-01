console.log("Script loaded!");

// Boolean to track position - true = left, false = right
let isOnLeft = true;

function moveTheThing() {
const thing = document.getElementById('theThing');
const leftBlock = document.getElementById('leftBlock');
const rightBlock = document.getElementById('rightBlock');

if (isOnLeft) {
// Move to right
rightBlock.appendChild(thing);
isOnLeft = false;
} else {
// Move to left
leftBlock.appendChild(thing);
isOnLeft = true;
}
}

function styleTheText() {
const text = document.getElementById('fancyText');
text.style.color = '#ff69b4'; // Hot pink color
text.style.fontFamily = 'cursive';
text.style.fontSize = '32px';
text.textContent = '♥ Hey look at this cool text! ♥';
}

function getFormValues(){
  // Get the values from the form fields
const firstValue = document.getElementById('firstField').value;
const secondValue = document.getElementById('secondField').value;
const thirdValue = document.getElementById('thirdField').checked;

  // Display the values in the results table
document.getElementById('firstResult').textContent = firstValue;
document.getElementById('secondResult').textContent = secondValue;
document.getElementById('thirdResult').textContent = thirdValue;
}


function countTheStuff(){
const pCount = document.getElementsByTagName('p').length;
const h2Count = document.getElementsByTagName('h2').length;
const tdCount = document.getElementsByTagName('td').length;

document.getElementById('countOfP').textContent = pCount;
document.getElementById('countOfH2').textContent = h2Count;
document.getElementById('countOfTD').textContent = tdCount;
}

function addNewRow(){
const table = document.getElementById('addRowsTable');
const rowCount = table.getElementsByTagName('tr').length;

const newRow = document.createElement('tr');
const newCell = document.createElement('td');
newCell.textContent = rowCount;

newRow.appendChild(newCell);
table.appendChild(newRow);
}


function yourBonusChallenge(){
const picture = document.getElementById('bonusPicture');

if (picture.style.display === 'none') {
picture.style.display = 'block';
} else {
picture.style.display = 'none';
}
}