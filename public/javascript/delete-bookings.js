document.addEventListener("DOMContentLoaded", () => {
  const deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach((button, index) => {
    button.addEventListener("click", async () => {
      const bookingCard = button.closest(".booking-card");
      const userId = bookingCard
        .querySelector(".booking-id")
        .textContent.replace("#", "");

      if (!confirm("Are you sure you want to delete this booking?")) return;

      try {
        const response = await fetch(`/api/bookings/${userId}`, {
          method: "DELETE",
        });

        if (response.ok) {
          bookingCard.remove();
          alert("Booking deleted successfully!");
        } else {
          const errorText = await response.text();
          alert("Failed to delete booking: " + errorText);
        }
      } catch (err) {
        console.error("Error deleting booking:", err);
        alert("Something went wrong. Check the console for details.");
      }
    });
  });
});
