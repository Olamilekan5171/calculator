// const myArr = [];
// const inputField = document.getElementById("myInput");
// const submitBtn = document.getElementById("myButton");
// const displayDiv = document.getElementById("myDiv");

// submitBtn.onclick = function () {
//   const text = inputField.value;
//   myArr.push(text);
//   inputField.value = "";
//   displayDiv.innerHTML = myArr;
// };

const toDoArray = []; // store todo items here

let toDoInput = document.getElementById("toDoinp");
// let display = document.getElementById("displayToDo");

function addTodo() {
  toDoArray.push(toDoInput.value); // pushing input value to my array
  console.log(toDoArray);
  displayToDo();
  toDoInput.value = "";
  //   display.innerHTML += toDoArray;
}

function displayToDo() {
  let display = document.getElementById("displayToDo");
  display.innerHTML = ""; // clear display div before adding new text to prevent duplicate

  for (let todo = 0; todo < toDoArray.length; todo++) {
    console.log(toDoArray);
    display.innerHTML += `<p>${toDoArray[todo]}</p>`;
  } // loop for displaying the todo items one by one
}

function displayName(name) {
  console.log(name);
}

let values = document.getElementById("displayVal");
let answerDisplay = document.getElementById("displayAns");
function showVal(num) {
  console.log(num);
  values.value += num;
}

function clearInp() {
  values.value = "";
}

function calculateVal(cal) {
  console.log(cal);

  if (cal.includes("*")) {
    let number = cal.split("*");
    console.log(number);
    let multiply = number[0] * number[1];
    console.log(multiply);

    // answerDisplay.innerText = multiply;
    values.value = multiply;
  } else if (cal.includes("+")) {
    let number = cal.split("+");
    console.log(number);
    let addition = Number(number[0]) + Number(number[1]);
    console.log(addition);

    // answerDisplay.innerText = multiply;
    values.value = addition;
  } else if (cal.includes("-")) {
    let number = cal.split("-");
    console.log(number);
    let sub = Number(number[0]) - Number(number[1]);
    console.log(sub);

    // answerDisplay.innerText = multiply;
    values.value = sub;
  } else if (cal.includes("/")) {
    let number = cal.split("/");
    console.log(number);
    let div = Number(number[0]) / Number(number[1]);
    console.log(div);

    // answerDisplay.innerText = multiply;
    values.value = div;
  }
}

function assignRole(user, role = "Guest") {
  console.log(user, role);
}
assignRole("charles", "Admin");
assignRole("david");
