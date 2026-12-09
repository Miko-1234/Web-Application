let userName = "Andrew";
let userAge = 21;
let userPets = ["Cat", "Dog"];
let userBalance = 1200;
const EVERY_DAY_SPENDING = 15.3;
let everyDaySpendingPerPet = 2.4;
let daysSurvived = 0;
//console.log("Text", variable) allows you to write to the console

console.log("User Name", userName);
console.log("User Age", userAge);
console.log("User Pets", userPets);
console.log("User Balance", userBalance);
console.log("Everyday Spending per Pet", everyDaySpendingPerPet);
console.log("Days survived", daysSurvived);

while (userBalance > 0) {
  let spending = EVERY_DAY_SPENDING + everyDaySpendingPerPet * userPets.length;
  userBalance -= spending;
  daysSurvived++;
}

console.log("User have sufficient money for " + daysSurvived + " days");

function nameVertical(name) {
  name = String(name);
  console.log(name);

  for (i = 0; i < name.length; i++) {
    console.log(name.charAt(i));
  }
}
// Sarah for example
nameVertical("Sarah");

// prettier-ignore
function httpResponse(n) {
  return n < 100 || n > 599 ? "Invalid code"
    : n < 200 ? "Informational responses"
    : n < 300 ? "Successful responses"
    : n < 400 ? "Redirection messages"
    : n < 500 ? "Client error responses"
    : "Server error responses";
}
function compareVariables(var1, var2) {
  console.log("var1:", var1);
  console.log("var2:", var2);

  if (var1 === var2) {
    console.log("The two variables have the same value and type");
  } else if (var1 == var2) {
    console.log("The two variables have the same value but not the same type");
    console.log("the type of var1 is " + typeof var1);
    console.log("the type of var2 is " + typeof var2);
  } else {
    console.log(
      "The two variables do not have the same value nor the same type",
    );
  }
}

compareVariables(5, 5); // gleicher Wert und Typ
compareVariables(5, "5"); // gleicher Wert nach Typumwandlung
compareVariables(5, "8"); // unterschiedliche Werte

function fibonacci(n) {
        //…
 }

// After completing the function pass different numbers instead of n and test the result.

fibonacci(n);