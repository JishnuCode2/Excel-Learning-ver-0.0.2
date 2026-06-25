// 1. Define a unique key to act as your "first-time" flag
const FIRST_TIME_FLAG = "has_visited_before";

let btn = document.getElementById("stb");
f = localStorage.getItem("completion");

// Temp code for resetting

// 2. Check if the flag exists in localStorage
if (!localStorage.getItem(FIRST_TIME_FLAG)) {
  // 3. This block ONLY runs on the very first visit.
  // Initialize your default local storage data here:
  localStorage.setItem("completion", 0);

  // 4. Set the flag so this block is skipped on subsequent visits
  localStorage.setItem(FIRST_TIME_FLAG, true);
}

// if (Number(f) == 1) {
//   localStorage.clear();
//   f = 0;
// } else {
//   btn.textContent = "Continue";
// }

function travel() {
  switch (Number(f)) {
    case 0:
      window.location.href = "day1/day1.html";
  }
}
