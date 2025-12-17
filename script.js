let plants = JSON.parse(localStorage.getItem("plants")) || [];

function savePlants() {
  localStorage.setItem("plants", JSON.stringify(plants));
}

function calculateNextWater(schedule) {
  const date = new Date();
  if (schedule === "Daily") date.setDate(date.getDate() + 1);
  if (schedule === "Every 2 Days") date.setDate(date.getDate() + 2);
  if (schedule === "Weekly") date.setDate(date.getDate() + 7);
  return date.toLocaleDateString();
}

function renderPlants() {
  const list = document.getElementById("plantList");
  list.innerHTML = "";

  if (plants.length === 0) {
    list.innerHTML = "<li>No plants added yet 🌱</li>";
    return;
  }

  plants.forEach((plant, index) => {
    const li = document.createElement("li");

    const info = document.createElement("div");
    info.className = "plant-info";
    info.innerHTML = `
      <strong class="${plant.watered ? 'watered' : ''}">${plant.name}</strong><br>
      💧 ${plant.schedule}<br>
      ⏰ Next: ${plant.nextWater}
    `;

    const actions = document.createElement("div");
    actions.className = "plant-actions";

    const waterBtn = document.createElement("button");
    waterBtn.textContent = "Watered";
    waterBtn.onclick = () => markWatered(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deletePlant(index);

    actions.appendChild(waterBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(info);
    li.appendChild(actions);
    list.appendChild(li);
  });
}

function addPlant() {
  const name = document.getElementById("plantName").value.trim();
  const schedule = document.getElementById("waterSchedule").value;

  if (!name || !schedule) {
    alert("Please fill all fields");
    return;
  }

  plants.push({
    name,
    schedule,
    watered: false,
    nextWater: calculateNextWater(schedule)
  });

  savePlants();
  renderPlants();

  document.getElementById("plantName").value = "";
  document.getElementById("waterSchedule").value = "";
}

function markWatered(index) {
  plants[index].watered = true;
  plants[index].nextWater = calculateNextWater(plants[index].schedule);
  savePlants();
  renderPlants();
}

function deletePlant(index) {
  plants.splice(index, 1);
  savePlants();
  renderPlants();
}

function checkReminders() {
  const today = new Date().toLocaleDateString();
  plants.forEach(plant => {
    if (plant.nextWater === today) {
      alert(`🌱 Reminder: Time to water ${plant.name}!`);
    }
  });
}

renderPlants();
checkReminders();