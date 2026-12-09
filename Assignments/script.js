// LECTURE: The switch Statement
let population = 130;
population > 33
  ? console.log("Portugal's population is above average")
  : console.log("Portugal's population is below average");

// Coding Challange 01:
// Mark and John are trying to compare their BMI (Body Mass Index), which is
// calculated using the formula:
// BMI = mass / height ** 2 = mass / (height * height) (mass in kg
// and height in meter).
// Your tasks:
// 1. Store Mark's and John's mass and height in variables
// 2. Calculate both their BMIs using the formula (you can even implement both
// versions)
// 3. Create a Boolean variable 'markHigherBMI' containing information about
// whether Mark has a higher BMI than John.
// Test data:
// § Data 1: Marks weights 78 kg and is 1.69 m tall. John weights 92 kg and is 1.95
// m tall.
// § Data 2: Marks weights 95 kg and is 1.88 m tall. John weights 85 kg and is 1.76
// m tall.
let markMass = 95;
let johnMass = 85;
let markHeight = 1.88;
let johnHeight = 1.76;
const markBMI = markMass / markHeight ** 2;
console.log("Mark BMI:", markBMI);
const johnBMI = johnMass / (johnHeight * johnHeight);
console.log("John BMI:", johnBMI);
const markHigherBMI = markBMI > johnBMI;
if (markHigherBMI) {
  console.log("Mark Has Higher BMI than John", markBMI, "Vs", johnBMI);
} else {
  console.log("John BMI is Higher than Mark BMI", johnBMI, "Vs", markBMI);
}

// Coding Challenge: 02
// Use the BMI example from Challenge #1, and the code you already wrote, and
// improve it.
// Your tasks:
// 1. Print a nice output to the console, saying who has the higher BMI. The message
// is either "Mark's BMI is higher than John's!" or "John's BMI is higher than Mark's!"
// 2. Use a template literal to include the BMI values in the outputs. Example: "Mark's
// BMI (28.3) is higher than John's (23.9)!"

// coding Challange: 03
// Coding Challenge #3
// There are two gymnastics teams, Dolphins and Koalas. They compete against each
// other 3 times. The winner with the highest average score wins a trophy!
// Your tasks:
// 1. Calculate the average score for each team, using the test data below
// 2. Compare the team's average scores to determine the winner of the competition,
// and print it to the console. Don't forget that there can be a draw, so test for that
// as well (draw means they have the same average score)
// 3. Bonus 1: Include a requirement for a minimum score of 100. With this rule, a
// team only wins if it has a higher score than the other team, and the same time a
// score of at least 100 points. Hint: Use a logical operator to test for minimum
// score, as well as multiple else-if blocks 😉
// 4. Bonus 2: Minimum score also applies to a draw! So a draw only happens when
// both teams have the same score and both have a score greater or equal 100
// points. Otherwise, no team wins the trophy
// Test data:
// § Data 1: Dolphins score 96, 108 and 89. Koalas score 88, 91 and 110
// § Data Bonus 1: Dolphins score 97, 112 and 101. Koalas score 109, 95 and 123
// § Data Bonus 2: Dolphins score 97, 112 and 101. Koalas score 109, 95 and 106

console.log("------Coding Challenge No: 03-------");
let dolphinAvg = (97 + 112 + 101) / 3;
let koalasAvg = (109 + 95 + 106) / 3;
console.log("Dolphin Average: ", dolphinAvg);
console.log("Koalas Average: ", koalasAvg);
if (dolphinAvg > koalasAvg && dolphinAvg >= 100) {
  console.log("Dolphin wins the Trophy:", dolphinAvg, "Vs", koalasAvg);
} else if (koalasAvg > dolphinAvg && koalasAvg >= 100) {
  console.log("Koalas Wins the Trophy:", koalasAvg, "Vs", dolphinAvg);
} else if (dolphinAvg == koalasAvg && dolphinAvg >= 100 && koalasAvg >= 100) {
  console.log("Draw! No Team win the Trophy");
} else {
  console.log("No Team will win the Trophy! Fight Again");
}
