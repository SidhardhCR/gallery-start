const displayedImage = document.querySelector('.displayed-img');
const thumbBar = document.querySelector('.thumb-bar');

const btn = document.querySelector('button');
const overlay = document.querySelector('.overlay');

/* Declaring the array of image filenames */
const imageFilenames = [
  'pic1.jpg',
  'pic2.jpg',
  'pic3.jpg',
  'pic4.jpg',
  'pic5.jpg'
];

/* Declaring the alternative text for each image file */
const altTexts = [
  'Image 1 description',
  'Image 2 description',
  'Image 3 description',
  'Image 4 description',
  'Image 5 description'
];

/* Looping through images */
for (let i = 0; i < imageFilenames.length; i++) {
  const filename = imageFilenames[i];
  const xxx = altTexts[i];

  // Create a new image element
  const newImage = document.createElement('img');
  newImage.setAttribute('src', 'images/' + filename);
  newImage.setAttribute('alt', xxx);

  // Append the new image to the thumb bar
  thumbBar.appendChild(newImage);

  // Add click event listener to change displayed image
  newImage.addEventListener('click', () => {
    displayedImage.setAttribute('src', 'images/' + filename);
    displayedImage.setAttribute('alt', xxx);
  });
}

/* Wiring up the Darken/Lighten button */
btn.addEventListener('click', () => {
  if (btn.getAttribute('class') === 'dark') {
    btn.setAttribute('class', 'light');
    btn.textContent = 'Lighten';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
  } else {
    btn.setAttribute('class', 'dark');
    btn.textContent = 'Darken';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
  }
});
