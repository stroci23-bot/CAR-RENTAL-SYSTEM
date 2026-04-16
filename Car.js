// ============================
// Firestore Car Details Page
// ============================

// Get car ID from URL
const params = new URLSearchParams(window.location.search);
const carId = params.get("id");

if (!carId) {
  console.error("Missing car ID in URL");
  document.body.innerHTML = `
    <div style="padding:40px;text-align:center">
      <h2>Car not found</h2>
      <p><a href="customer.html">Back to dashboard</a></p>
    </div>`;
  throw new Error("Missing car ID");
}

// Firestore reference
const db = firebase.firestore();

// Load car data
async function loadCar() {
  try {
    const doc = await db.collection("cars").doc(carId).get();

    if (!doc.exists) {
      console.error("Car not found");
      document.body.innerHTML = `
        <div style="padding:40px;text-align:center">
          <h2>Car not found</h2>
          <p><a href="customer.html">Back to dashboard</a></p>
        </div>`;
      return;
    }

    const car = doc.data();

    // Fill DOM
    document.getElementById("carName").textContent = car.name;
    document.getElementById("price").textContent = car.pricePerDay;

    // Handle missing images safely
    const img = document.getElementById("carImage");
    img.src = car.image?.exterior || "../image/placeholder.jpg";
    img.onerror = () => img.src = "../image/placeholder.jpg";

  } catch (err) {
    console.error("Error loading car:", err);
  }
}

// Start
loadCar();
