// Create a constructor for the dogs
function Dog(name, breed, show, description, mySound, canTalk) {
    this.name = name;
    this.breed = breed;
    this.show = show;
    this.description = description;
    this.mySound = mySound;
    this.canTalk = canTalk;
    // Create a greeting method
    this.myGreeting = function() {
        let message = "Hello, my name is " + this.name + ". " +
            "I am a " + this.breed + ". " +
            "I appeared in " + this.show + ". " +
            this.description + ". " +
            "My sound is: " + this.mySound + " ";
        // Check if the dog can talk
        if (this.canTalk === true) {
            message += "I can talk!";
        } else {
            message += "I cannot talk.";
        }
        // Add subtle movie references for each dog
        if (this.name === "Charlie B. Barkin") {
            message += "<br>Burt Reynolds gave me my voice " +
                "in the original movie. " +
                "Not every dog makes an impossible, 28 hour run to Texarkana " +
                "in a TransAm!";
        } else if (this.name === "Rooster") {
            message += "<br>You may recognize my voice as that of the great Harrison Ford. " +
                "I may be an old dog now, but Ive had adventures all over the globe tracking down some of the world’s rarest artifacts! " +
                "Before that I was outrunning Corellian class Imperial starships " +
                " and I made the Kessel Run in less than 12 parsecs!";
        } else if (this.name === "Copper") {
            message += "<br> I’m brought to life by the iconic voice of Kurt Russel " +
               
                "Im a fox hunter by trade, though one time I rescued the President and got him out of New York and " +
                "after that I brought order to the mean streets of Tombstone! "
                
        }
        return message;
    };
}
// Create Charlie from All Dogs Go to Heaven
let dog1 = new Dog(
    "Charlie B. Barkin",
    "German Shepherd mix",
    "All Dogs Go to Heaven: The Series",
    "A clever dog who learns about friendship, loyalty and in the end, sacrifice",
    "You can’t keep a good dog down.",
    true
);
// Create Rooster from The Secret Life of Pets 2
let dog2 = new Dog(
    "Rooster",
    "Welsh Sheepdog",
    "The Secret Life of Pets 2",
    "A tough farm dog who teaches Max to be brave",
    "You have to face your fears!",
    true
);
// Create Copper from The Fox and the Hound
let dog3 = new Dog(
    "Copper",
    "Bloodhound",
    "The Fox and the Hound",
    "A hunting dog who becomes friends with a fox named Tod",
    "A good friend is worth holding on to!",
    true
);
// Store all three dogs in an array
let dogs = [dog1, dog2, dog3];
// Display each dog's information
for (let dog of dogs) {
    // Display the dog's name
    document.getElementById("dogList").innerHTML +=
        "<h3>" + dog.name + "</h3>";
    // Use a for in loop to display properties
    for (let property in dog) {
        // Only display properties, not functions
        if (typeof dog[property] !== "function") {
            document.getElementById("dogList").innerHTML +=
                property + ": " + dog[property] + "<br>";
        }
    }
}
// Ask the user to choose a dog
let choice = prompt(
    "Choose a dog: Charlie B. Barkin, Rooster, or Copper"
);
// Find the dog the user selected
let selected = null;
if (choice !== null) {
    // Remove extra spaces and ignore capitalization
    choice = choice.trim().toLowerCase();
    for (let dog of dogs) {
        if (choice === dog.name.toLowerCase()) {
            selected = dog;
        }
    }
}
// Display the selected dog's greeting
if (selected !== null) {
    document.getElementById("selectedDog").innerHTML =
        selected.myGreeting();
} else {
    // Display an error if the name is not found
    document.getElementById("selectedDog").innerHTML =
        "Sorry, that dog is not in the list.";
}

