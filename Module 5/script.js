// Create a dog using an object literal
let myDog = {
    name: "Charlie B. Barkin",
    breed: "German Shepherd mix",
    show: "All Dogs Go to Heaven: The Series",
    description: "A clever dog who learns about friendship, loyalty and eventually sacrifice",
    mySound: "I always find a way out of trouble!",
	voiceActor: "Burt Reynolds"
};
// Display the first dog's information
document.getElementById("dog1").innerHTML =
    "Hello, my name is " + myDog.name + ". " +
    "When I bark I say " + myDog.mySound + " " +
    "I starred in " + myDog.show + ". " +
    "I am a " + myDog.breed + ". " +
	myDog.description + ".<br>" +
	myDog.voiceActor + " gave me my voice in the original movie. " +
	"All dogs may go to heaven but not all dogs make a run to Texarkana in a TransAm!";

// Create a constructor for the dog
function Dog(name, breed, show, description, mySound, canTalk) {
    this.name = name;
    this.breed = breed;
    this.show = show;
    this.description = description;
    this.mySound = mySound;
    this.canTalk = canTalk;
    // Create the greeting method
    this.myGreeting = function() {
        document.getElementById("dog2").innerHTML =
            "Hello, my name is " + this.name + ". " +
            "When I bark I say " + this.mySound + " " +
            "I starred in " + this.show + ". " +
            "I am a " + this.breed + ". " +
            this.description + ". " +
            "Can I talk? " + this.canTalk + ".";
    };
}
// Create another dog using the constructor
let myDogConst = new Dog(
    "Charlie B. Barkin",
    "German Shepherd mix",
    "All Dogs Go to Heaven: The Series",
    "A clever dog who learns about friendship",
    "I always find a way out of trouble!",
    true
);
// Call the method to display the greeting
myDogConst.myGreeting();
