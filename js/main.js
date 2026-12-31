
console.log("Kal Private Christmas Portal Started!");

// ===================================
// SCREEN ELEMENTS
// ===================================

const welcomeScreen = document.getElementById("welcomeScreen");
const accessScreen = document.getElementById("accessScreen");
const recipientScreen = document.getElementById("recipientScreen");
const giftScreen = document.getElementById("giftScreen");

const startButton = document.getElementById("startBtn");
const accessBackButton = document.getElementById("accessBackBtn");
const giftBackButton = document.getElementById("giftBackBtn");

const secretCodeInput = document.getElementById("secretCode");
const unlockButton = document.getElementById("unlockBtn");
const accessError = document.getElementById("accessError");

const giftTitle = document.getElementById("giftTitle");
const giftDescription = document.getElementById("giftDescription");

const giftBox = document.getElementById("giftBox");
const openGiftButton = document.getElementById("openGiftBtn");

const messageReveal = document.getElementById("messageReveal");
const messageHeading = document.getElementById("messageHeading");
const personalMessage = document.getElementById("personalMessage");
const giftGreetingImage =
    document.getElementById("giftGreetingImage");

// ===================================
// SCREEN NAVIGATION
// ===================================

function showScreen(screen) {

    welcomeScreen.classList.add("hidden");
    accessScreen.classList.add("hidden");
    recipientScreen.classList.add("hidden");
    giftScreen.classList.add("hidden");

    screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

startButton.addEventListener("click", function () {

    secretCodeInput.value = "";
    accessError.textContent = "";

    showScreen(accessScreen);

});

accessBackButton.addEventListener("click", function () {
    showScreen(welcomeScreen);
});

giftBackButton.addEventListener("click", function () {

    currentRecipient = null;

    secretCodeInput.value = "";
    accessError.textContent = "";

    showScreen(accessScreen);

});

// ===================================
// PERSONAL GIFT
// ===================================

let currentRecipient = null;

function openRecipientGift(name) {

    const gift = personalMessages[name];

    if (!gift) {
        accessError.textContent = "Gift information unavailable.";
        return;
    }

    currentRecipient = name;

    giftTitle.textContent = "A Gift for " + name + " 🎄";

    giftDescription.textContent =
        "Something special has been prepared just for you.";

    messageHeading.textContent = gift.heading;
    personalMessage.textContent = gift.message;

    giftBox.classList.remove("opened");

    messageReveal.classList.add("hidden");
    messageReveal.classList.remove("show-message");

    openGiftButton.classList.remove("hidden");
    openGiftButton.disabled = false;

    openGiftButton.textContent = "Open My Gift 🎁";

    showScreen(giftScreen);
    if (name === "Adi") {
    giftGreetingImage.src =
        "assets/images/adi-birthday.png";

    giftGreetingImage.alt =
        "Happy Birthday Adi";
} else {
    giftGreetingImage.src =
        "assets/images/christmas-greeting.png";

    giftGreetingImage.alt =
        "Merry Christmas greeting";
}

}

// ===================================
// SECRET CODE VALIDATION
// ===================================

function unlockGift() {

    const enteredCode = secretCodeInput.value
        .trim()
        .toUpperCase();

    accessError.textContent = "";

    if (!enteredCode) {
        accessError.textContent = "Please enter your secret code.";
        return;
    }

    const recipient = accessCodes[enteredCode];

    if (!recipient) {

        accessError.textContent =
            "Incorrect code. Please check your secret code.";

        secretCodeInput.value = "";
        secretCodeInput.focus();

        return;
    }

    openRecipientGift(recipient);

}

unlockButton.addEventListener("click", unlockGift);

secretCodeInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        unlockGift();
    }

});

// ===================================
// OPEN CHRISTMAS GIFT
// ===================================

openGiftButton.addEventListener("click", function () {

    if (!currentRecipient ||
        giftBox.classList.contains("opened")) {
        return;
    }

    giftBox.classList.add("opened");

    openGiftButton.disabled = true;

    openGiftButton.textContent =
        "Your Surprise Is Unwrapping...";

    setTimeout(function () {

        messageReveal.classList.remove("hidden");

        messageReveal.classList.add("show-message");

        openGiftButton.classList.add("hidden");

    }, 1200);

});

