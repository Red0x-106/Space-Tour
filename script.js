const facts = [
    "The Sun is a star.",
    "Jupiter is the largest planet in the Solar System.",
    "Mercury is the closest planet to the Sun.",
    "Venus is the hottest planet in the Solar System.",
    "Mars is known as the Red Planet.",
    "Saturn has a large system of rings.",
    "Uranus rotates on its side.",
    "Neptune has some of the fastest winds in the Solar System.",
    "A day on Venus is longer than a year on Venus.",
    "The Solar System is about 4.6 billion years old."
    
];


const factButton = document.getElementById("factButton");
const randomFact = document.getElementById("randomFact");


factButton.addEventListener("click", function() {
    const randomNumber = Math.floor(Math.random() * facts.length);


    randomFact.textContent = facts[randomNumber];


});
