  let randomNum = Math.random(); // 0.5
  randomNum *= 5; // 2.5
  randomNum++; // 3.5.
  randomNum = Math.floor(randomNum); // 3

  console.log(randomNum);
  if (randomNum == 4 || randomNum == 5 ) {
    console.log("Equal to 4 or 5");
  } else if (randomNum == 2 || randomNum == 3) {
    console.log("Equal to 2 or 3");
  } else {
    console.log("Equal to 1");
  }

if (randomNum !== 3 ) {
    console.log("Not Equal to 3");
  }


    

if (randomNum !== 3 && randomNum !== 5 ) {
    console.log("Not equal to 3 or 5");
  }


if (randomNum == 4 || randomNum == 2 ) {
    console.log("Equal to 2 or 4");
  }

