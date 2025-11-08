const form = document.querySelector("form");

if (!form) {
  console.error("Form not found in the DOM!");
} else {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newUser = {
      name: form.elements["name"].value.trim(),
      surname: form.elements["surname"].value.trim(),
      email: form.elements["email"].value.trim(),
      message: form.elements["message"].value.trim(),
    };

    // Basic client-side validation
    if (
      !newUser.name ||
      !newUser.surname ||
      !newUser.email ||
      !newUser.message
    ) {
      alert("Please fill in all fields before submitting.");
      return;
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error("Server error:", errText);
        alert("Error submitting form: " + errText);
        return;
      }

      const data = await response.json();
      console.log("Server response:", data);

      // Show success message
      const successMsg = document.createElement("div");
      successMsg.textContent = `✅ Booking successful, ${data.name}! Redirecting to bookings...`;
      successMsg.style.background = "#d4edda";
      successMsg.style.color = "#155724";
      successMsg.style.padding = "10px";
      successMsg.style.borderRadius = "5px";
      successMsg.style.marginTop = "15px";
      form.insertAdjacentElement("afterend", successMsg);

      form.reset();

      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = "/bookings";
      }, 2000);
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  });
}
