document.addEventListener("DOMContentLoaded", () => {
  const editButtons = document.querySelectorAll(".edit-btn");
  const modal = document.getElementById("editModal");
  const form = document.getElementById("editForm");
  const cancelBtn = modal.querySelector(".cancel-btn");

  const idInput = document.getElementById("edit-id");
  const nameInput = document.getElementById("edit-name");
  const surnameInput = document.getElementById("edit-surname");
  const emailInput = document.getElementById("edit-email");
  const messageInput = document.getElementById("edit-message");

  // Open edit modal
  editButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".booking-card");
      const id = card.querySelector(".booking-id").textContent.replace("#", "");
      const name = card.querySelector("strong + span")?.textContent || "";
      const nameText = card
        .querySelector(".booking-body p:nth-child(1)")
        .textContent.replace("Name:", "")
        .trim();
      const emailText = card
        .querySelector(".booking-body p:nth-child(2)")
        .textContent.replace("Email:", "")
        .trim();
      const messageText = card
        .querySelector(".booking-body p:nth-child(3)")
        .textContent.replace("Message:", "")
        .trim();

      const [firstName, lastName] = nameText.split(" ");

      idInput.value = id;
      nameInput.value = firstName || "";
      surnameInput.value = lastName || "";
      emailInput.value = emailText || "";
      messageInput.value = messageText || "";

      modal.classList.remove("hidden");
    });
  });

  // Close modal
  cancelBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  // Handle form submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = idInput.value;
    const updatedUser = {
      name: nameInput.value,
      surname: surnameInput.value,
      email: emailInput.value,
      message: messageInput.value,
    };

    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedUser),
      });

      if (response.ok) {
        alert("Booking updated successfully!");
        location.reload(); // refresh to show changes
      } else {
        const error = await response.text();
        alert("Failed to update booking: " + error);
      }
    } catch (err) {
      console.error("Error updating booking:", err);
      alert("Something went wrong. Check console for details.");
    }
  });
});
