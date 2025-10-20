// lab 2 page color changer
window.onload = function () {
    //slider element
    const red = document.getElementById('red');
    const green = document.getElementById('green');
    const blue = document.getElementById('blue');
    const page = document.documentElement;
    // Function to change the background color
  function changeColor() {
    const r = red.value;   // red value
    const g = green.value; // green value
    const b = blue.value;  // blue value

    // set the new color
    page.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    // show the current color
    console.log(`Color changed to rgb(${r}, ${g}, ${b})`);
    }
 // Run the function 
     red.addEventListener('input', changeColor);
     green.addEventListener('input', changeColor);
     blue.addEventListener('input', changeColor);

  // refresh the color
  changeColor();
};