// Simple bar chat from Array Data

// create a function that takes an array of numbers
// and generate a simple text bar chat

function barChart(arr) {
  let newArr = arr.map((element, index) => {
    let star = "";
    for (let i = 0; i < element; i++) {
      star += "*";
    }
    return `${index + 1} : ${star}`;
  });
  return newArr.join("\n");
}

console.log(barChart([5, 3, 9, 2]));

// THE OUTPUT SHOULD BE LIKE
// 1 : *****
// 2 : ***
// 3 : *********
// 4 : **
