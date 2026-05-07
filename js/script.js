function toggleBanner() {
  alert("Membership details coming soon!");
}

function getPlant() {
  const sunlight = document.getElementById("sunlight").value;
  const care = document.getElementById("care").value;
  const pet = document.getElementById("pet").value;

  let plant = "Pothos 🌿";

  if (sunlight === "Low Light" && care.includes("Beginner")) {
    plant = "Snake Plant 🪴";
  } 
  else if (sunlight === "Bright Light") {
    plant = "Fiddle Leaf Fig 🌳";
  }

  document.getElementById("result").innerText = "Recommended: " + plant;
}

function updateDateTime() {
  const now = new Date();

  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };

  const date = now.toLocaleDateString('en-US', options);
  const time = now.toLocaleTimeString('en-US');

  document.getElementById("datetime").innerText =
    date + " | " + time;
}

// run first time
updateDateTime();

// update every second
setInterval(updateDateTime, 1000);
