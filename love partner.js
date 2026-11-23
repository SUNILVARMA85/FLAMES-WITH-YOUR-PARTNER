javascript
function calculateFlames() {

    // Get names
    let name1 = document.getElementById("name1").value
        .toLowerCase()
        .replace(/\s/g, "");

    let name2 = document.getElementById("name2").value
        .toLowerCase()
        .replace(/\s/g, "");

    // Check empty names
    if (name1 === "" || name2 === "") {

        document.getElementById("result").innerHTML =
            "⚠️ Please enter both names!";

        document.getElementById("loveScore").innerHTML = "";

        return;
    }

    // =====================================
    // FLAMES CALCULATION
    // =====================================

    let list1 = name1.split("");
    let list2 = name2.split("");

    // Remove common letters
    for (let letter of name1) {

        let index = list2.indexOf(letter);

        if (index !== -1) {

            let index1 = list1.indexOf(letter);

            if (index1 !== -1) {
                list1.splice(index1, 1);
            }

            list2.splice(index, 1);
        }
    }

    // Remaining letters count
    let count = list1.length + list2.length;

    // FLAMES
    let flames = [
        "Friends:- True friends are never a part, may be in distance but never in heart.",

        "Love:- Love is not when a person leaves you for one mistake. Love is when that person corrects your hundred mistakes, stays patient with you and still chooses to be with you every single time.",

        "Affection:- Affection refers to a feeling of liking, or love towards someone or something.",

        "Marriage:- A relationship in which one person is always right and the other person is the husband.",

        "Enemies:- Allow your enemies their space to hate; they will destroy themselves in the process.",

        "Siblings:- A bond that makes the same person you constantly fight with, you can care deeply about without a second thought. A piece of your childhood which can never be lost."
    ];

    // Prevent count = 0 issue
    if (count === 0) {
        count = 1;
    }

    // Calculate FLAMES result
    while (flames.length > 1) {

        let index = (count % flames.length) - 1;

        if (index >= 0) {

            flames =
                flames.slice(index + 1)
                .concat(flames.slice(0, index));

        } else {

            flames.pop();
        }
    }

    // Display FLAMES result
    document.getElementById("result").innerHTML =
        "❤️ FLAMES Result:<br>" + flames[0];

    // =====================================
    // TRUE LOVE SCORE
    // =====================================

    let combineString = name1 + name2;

    let lowerCaseString = combineString.toLowerCase();

    // TRUE
    let t = lowerCaseString.split("t").length - 1;
    let r = lowerCaseString.split("r").length - 1;
    let u = lowerCaseString.split("u").length - 1;
    let e = lowerCaseString.split("e").length - 1;

    let trueScore = t + r + u + e;

    // LOVE
    let l = lowerCaseString.split("l").length - 1;
    let o = lowerCaseString.split("o").length - 1;
    let v = lowerCaseString.split("v").length - 1;
    let e2 = lowerCaseString.split("e").length - 1;

    let love = l + o + v + e2;

    // Combine TRUE + LOVE
    let loveScore = parseInt(
        String(trueScore) + String(love)
    );

    // =====================================
    // LOVE SCORE MESSAGE
    // =====================================

    let message = "";

    if (loveScore < 10 || loveScore > 90) {

        message =
            `Your score is ${loveScore} and you go together like Coke and Mentos.`;

    } else if (loveScore >= 40 && loveScore <= 50) {

        message =
            `Your score is ${loveScore} and you are alright.`;

    } else {

        message =
            `Your love score is ${loveScore}.`;
    }

    // Display Love Score
    document.getElementById("loveScore").innerHTML =
        "💖 TRUE LOVE SCORE 💖<br>" + message;
}


// =====================================
// RESET FUNCTION
// =====================================

function resetForm() {

    document.getElementById("name1").value = "";

    document.getElementById("name2").value = "";

    document.getElementById("result").innerHTML = "";

    document.getElementById("loveScore").innerHTML = "";
}

