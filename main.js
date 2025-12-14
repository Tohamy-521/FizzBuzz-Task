
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     }
//     else if (i % 3 === 0) {
//         console.log("Fizz");
//     }
//     else if (i % 5 === 0) {
//         console.log("Buzz");
//     }
//     else {
//         const type = i % 2 === 0 ? "Even" : "Odd";
//         console.log(`${type} number: ${i}`);
//     }
// }


for (let i = 1; i <= 100; i++) {
    let output =
    i % 15 === 0 ? "FizzBuzz" :
    i % 3 === 0  ? "Fizz" :
    i % 5 === 0  ? "Buzz" :
    `${i % 2 === 0 ? "Even" : "Odd"} number: ${i}`;

    console.log(output);
}