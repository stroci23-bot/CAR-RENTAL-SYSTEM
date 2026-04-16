// ============================
// Firestore Booking Module
// ============================

// Create a new booking
async function createBooking(bookingObj) {
  try {
    const ref = await db.collection("bookings").add(bookingObj);
    console.log("Booking created with ID:", ref.id);
    return ref.id;
  } catch (err) {
    console.error("Error creating booking:", err);
    throw err;
  }
}

// Listen to all bookings (admin)
function listenAllBookings(callback) {
  return db.collection("bookings")
    .orderBy("createdAt", "desc")
    .onSnapshot(snapshot => {
      const list = [];
      snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      callback(list);
    });
}

// Listen to bookings for a specific user (customer)
function listenUserBookings(email, callback) {
  return db.collection("bookings")
    .where("email", "==", email)
    .orderBy("createdAt", "desc")
    .onSnapshot(snapshot => {
      const list = [];
      snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      callback(list);
    });
}

// Update booking status (admin)
async function updateBookingStatus(bookingId, newStatus) {
  try {
    await db.collection("bookings").doc(bookingId).update({
      status: newStatus
    });
    console.log("Booking updated:", bookingId);
  } catch (err) {
    console.error("Error updating booking:", err);
    throw err;
  }
}

// Delete a booking
async function deleteBooking(bookingId) {
  try {
    await db.collection("bookings").doc(bookingId).delete();
    console.log("Booking deleted:", bookingId);
  } catch (err) {
    console.error("Error deleting booking:", err);
    throw err;
  }
}

// Export functions
window.BookingAPI = {
  createBooking,
  listenAllBookings,
  listenUserBookings,
  updateBookingStatus,
  deleteBooking
};
