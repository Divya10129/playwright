let mark = 55;  // input mark

if (mark > 85) {
    console.log("Grade A");
} else if (mark > 60) {
    console.log("Grade B");
} else if (mark > 50) {
    console.log("Grade C");
} else {
    console.log("Grade D");
}

//loop
let input = 5;

for (let i = 0; i <= input; i++) {
    if (i % 2 !== 0) {   // check if odd
        console.log(i);
    }
}


// Reverse the name
let name = "Divyabharathi";   // your name

let reversedName = name.split("").reverse().join("");
console.log("Reversed Name: " + reversedName);

let char = "a";
let count = 0;


let fname = "Divyabharathi"; 

for (let i = 0; i < fname.length; i++) {
    if (fname[i].toLowerCase() === char.toLowerCase()) {
        count++;
    }
}

console.log(`The character '${char}' occurs ${count} times in the name.`);