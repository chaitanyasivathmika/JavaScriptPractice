// List of JS files (add more as needed)
const jsFiles = [
  "test.js",
  "demo37.js"
];

const buttonContainer = document.getElementById("js-buttons");

// Create buttons for each JS file
jsFiles.forEach(file => {
  const button = document.createElement("button");
  button.textContent = file;
  button.className = "js-button";
  button.onclick = () => {
    const script = document.createElement("script");
    script.src = file;
    script.onload = () => console.log(`${file} loaded`);
    document.body.appendChild(script);
  };
  buttonContainer.appendChild(button);
});
