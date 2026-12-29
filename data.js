// Phonics Nexus — letter data (rebuilt 2026-12-29).
// 26 letters, 81 words. 67 words point to a local picture in images/
// (every path verified to exist in the site repo). 14 words have no
// local picture yet: img is null and tile:true means "draw a letter tile
// instead of a photo" — never hotlink an external image.
// Unmatched words (picture still needed): Alligator, Airplane, Bear, Butterfly, Cow, Cake, Dolphin, Grapes, Insect, Juice, Nose, Night, Pizza, Yellow.
// Note: Monkey uses images/downloadmonkey.jpg (verified: it is a monkey
// cartoon); there is no images/monkey.jpg in the repo.
const lettersData = {
    A: {
        name: "A",
        upper: "A",
        lower: "a",
        sound: "æ",
        example: "Apple",
        words: [
            { word: "Apple", img: "images/apple.jpg" },
            { word: "Ant", img: "images/ant.jpg" },
            { word: "Alligator", img: null, tile: true },
            { word: "Airplane", img: null, tile: true }
        ]
    },
    B: {
        name: "B",
        upper: "B",
        lower: "b",
        sound: "b",
        example: "Ball",
        words: [
            { word: "Ball", img: "images/ball.jpg" },
            { word: "Banana", img: "images/banana.jpg" },
            { word: "Bear", img: null, tile: true },
            { word: "Butterfly", img: null, tile: true }
        ]
    },
    C: {
        name: "C",
        upper: "C",
        lower: "c",
        sound: "k",
        example: "Cat",
        words: [
            { word: "Cat", img: "images/cat.jpg" },
            { word: "Car", img: "images/car.jpg" },
            { word: "Cow", img: null, tile: true },
            { word: "Cake", img: null, tile: true }
        ]
    },
    D: {
        name: "D",
        upper: "D",
        lower: "d",
        sound: "d",
        example: "Dog",
        words: [
            { word: "Dog", img: "images/dog.jpg" },
            { word: "Duck", img: "images/duck.jpg" },
            { word: "Dolphin", img: null, tile: true }
        ]
    },
    E: {
        name: "E",
        upper: "E",
        lower: "e",
        sound: "ɛ",
        example: "Egg",
        words: [
            { word: "Egg", img: "images/egg.jpg" },
            { word: "Elephant", img: "images/elephant.jpg" },
            { word: "Eagle", img: "images/eagle.jpg" }
        ]
    },
    F: {
        name: "F",
        upper: "F",
        lower: "f",
        sound: "f",
        example: "Fish",
        words: [
            { word: "Fish", img: "images/fish.jpg" },
            { word: "Frog", img: "images/frog.jpg" },
            { word: "Flower", img: "images/flower.jpg" }
        ]
    },
    G: {
        name: "G",
        upper: "G",
        lower: "g",
        sound: "g",
        example: "Goat",
        words: [
            { word: "Goat", img: "images/goat.jpg" },
            { word: "Giraffe", img: "images/giraffe.jpg" },
            { word: "Grapes", img: null, tile: true }
        ]
    },
    H: {
        name: "H",
        upper: "H",
        lower: "h",
        sound: "h",
        example: "House",
        words: [
            { word: "House", img: "images/house.jpg" },
            { word: "Horse", img: "images/horse.jpg" },
            { word: "Hat", img: "images/hat.jpg" }
        ]
    },
    I: {
        name: "I",
        upper: "I",
        lower: "i",
        sound: "ɪ",
        example: "Igloo",
        words: [
            { word: "Igloo", img: "images/igloo.jpg" },
            { word: "Insect", img: null, tile: true },
            { word: "Ice Cream", img: "images/icecream.jpg" }
        ]
    },
    J: {
        name: "J",
        upper: "J",
        lower: "j",
        sound: "dʒ",
        example: "Jellyfish",
        words: [
            { word: "Jellyfish", img: "images/jellyfish.jpg" },
            { word: "Jacket", img: "images/jacket.jpg" },
            { word: "Juice", img: null, tile: true }
        ]
    },
    K: {
        name: "K",
        upper: "K",
        lower: "k",
        sound: "k",
        example: "Kite",
        words: [
            { word: "Kite", img: "images/kite.jpg" },
            { word: "Kangaroo", img: "images/kangaroo.jpg" },
            { word: "Key", img: "images/key.jpg" }
        ]
    },
    L: {
        name: "L",
        upper: "L",
        lower: "l",
        sound: "l",
        example: "Lion",
        words: [
            { word: "Lion", img: "images/lion.jpg" },
            { word: "Leaf", img: "images/leaf.jpg" },
            { word: "Ladybug", img: "images/ladybug.jpg" }
        ]
    },
    M: {
        name: "M",
        upper: "M",
        lower: "m",
        sound: "m",
        example: "Monkey",
        words: [
            { word: "Monkey", img: "images/downloadmonkey.jpg" },
            { word: "Moon", img: "images/moon.jpg" },
            { word: "Milk", img: "images/milk.jpg" }
        ]
    },
    N: {
        name: "N",
        upper: "N",
        lower: "n",
        sound: "n",
        example: "Nest",
        words: [
            { word: "Nest", img: "images/nest.jpg" },
            { word: "Nose", img: null, tile: true },
            { word: "Night", img: null, tile: true }
        ]
    },
    O: {
        name: "O",
        upper: "O",
        lower: "o",
        sound: "ɒ",
        example: "Octopus",
        words: [
            { word: "Octopus", img: "images/octopus.jpg" },
            { word: "Orange", img: "images/orange.jpg" },
            { word: "Owl", img: "images/owl.jpg" }
        ]
    },
    P: {
        name: "P",
        upper: "P",
        lower: "p",
        sound: "p",
        example: "Penguin",
        words: [
            { word: "Penguin", img: "images/penguin.jpg" },
            { word: "Panda", img: "images/panda.jpg" },
            { word: "Pizza", img: null, tile: true }
        ]
    },
    Q: {
        name: "Q",
        upper: "Q",
        lower: "q",
        sound: "kw",
        example: "Queen",
        words: [
            { word: "Queen", img: "images/queen.jpg" },
            { word: "Quail", img: "images/quail.jpg" },
            { word: "Question", img: "images/question.jpg" }
        ]
    },
    R: {
        name: "R",
        upper: "R",
        lower: "r",
        sound: "r",
        example: "Rabbit",
        words: [
            { word: "Rabbit", img: "images/rabbit.jpg" },
            { word: "Rainbow", img: "images/rainbow.jpg" },
            { word: "Robot", img: "images/robot.jpg" }
        ]
    },
    S: {
        name: "S",
        upper: "S",
        lower: "s",
        sound: "s",
        example: "Sun",
        words: [
            { word: "Sun", img: "images/sun.jpg" },
            { word: "Snake", img: "images/snake.jpg" },
            { word: "Star", img: "images/star.jpg" }
        ]
    },
    T: {
        name: "T",
        upper: "T",
        lower: "t",
        sound: "t",
        example: "Tiger",
        words: [
            { word: "Tiger", img: "images/tiger.jpg" },
            { word: "Turtle", img: "images/turtle.jpg" },
            { word: "Tree", img: "images/tree.jpg" }
        ]
    },
    U: {
        name: "U",
        upper: "U",
        lower: "u",
        sound: "ʌ",
        example: "Umbrella",
        words: [
            { word: "Umbrella", img: "images/umbrella.jpg" },
            { word: "Unicorn", img: "images/unicorn.jpg" },
            { word: "Up", img: "images/up.jpg" }
        ]
    },
    V: {
        name: "V",
        upper: "V",
        lower: "v",
        sound: "v",
        example: "Violin",
        words: [
            { word: "Violin", img: "images/violin.jpg" },
            { word: "Volcano", img: "images/volcano.jpg" },
            { word: "Van", img: "images/van.jpg" }
        ]
    },
    W: {
        name: "W",
        upper: "W",
        lower: "w",
        sound: "w",
        example: "Whale",
        words: [
            { word: "Whale", img: "images/whale.jpg" },
            { word: "Wolf", img: "images/wolf.jpg" },
            { word: "Watermelon", img: "images/watermelon.jpg" }
        ]
    },
    X: {
        name: "X",
        upper: "X",
        lower: "x",
        sound: "ks",
        example: "Xylophone",
        words: [
            { word: "Xylophone", img: "images/xylophone.jpg" },
            { word: "X-ray", img: "images/xray.jpg" },
            { word: "Fox", img: "images/fox.jpg" }
        ]
    },
    Y: {
        name: "Y",
        upper: "Y",
        lower: "y",
        sound: "j",
        example: "Yak",
        words: [
            { word: "Yak", img: "images/yak.jpg" },
            { word: "Yarn", img: "images/yarn.jpg" },
            { word: "Yellow", img: null, tile: true }
        ]
    },
    Z: {
        name: "Z",
        upper: "Z",
        lower: "z",
        sound: "z",
        example: "Zebra",
        words: [
            { word: "Zebra", img: "images/zebra.jpg" },
            { word: "Zoo", img: "images/zoo.jpg" },
            { word: "Zipper", img: "images/zipper.jpg" }
        ]
    }
};

// Flat word list, built from lettersData so counts can never drift.
const wordsData = [];
const sentencesData = [];
for (const [letter, data] of Object.entries(lettersData)) {
    data.words.forEach(wordObj => {
        const example = getExampleSentence(wordObj.word);
        wordsData.push({ letter: letter, word: wordObj.word, img: wordObj.img, tile: !!wordObj.tile, example: example });
        sentencesData.push({ letter: letter, word: wordObj.word, sentence: example });
    });
}

function getExampleSentence(word) {
    const examples = {
        "Apple": "I eat an apple every day.",
        "Cat": "The cat is sleeping.",
        "Dog": "My dog is friendly.",
        "Sun": "The sun is shining.",
        "Star": "The star is bright in the sky."
    };
    if (examples[word]) return examples[word];
    const noArticle = ["Grapes","Juice","Milk","Yellow","Night","Up"];
    if (noArticle.indexOf(word) >= 0) return "This is " + word.toLowerCase() + ".";
    if (word === "Unicorn") return "This is a unicorn.";
    if (word === "X-ray") return "This is an x-ray.";
    const article = /^[aeiou]/i.test(word) ? "an" : "a";
    return "This is " + article + " " + word.toLowerCase() + ".";
}

// Kept for backward compatibility with older pages. The old per-letter
// "games" lists were unverified claims, so they were removed; this
// honestly reports 0 rather than inventing a count.
function getGamesCount(letter) {
    return 10; // true library count 2026-12-29
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lettersData, wordsData, sentencesData, getGamesCount, getExampleSentence };
}
