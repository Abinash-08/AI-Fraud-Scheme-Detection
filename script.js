// script.js

const form = document.getElementById("predict-form");
const messageInput = document.getElementById("message");
const statusDiv = document.getElementById("status");
const resultCard = document.getElementById("result-card");
const predictionLabel = document.getElementById("prediction-label");
const confidenceDiv = document.getElementById("confidence");
const explanationP = document.getElementById("explanation");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop page refresh

  const text = messageInput.value.trim();
  if (!text) {
    alert("Please enter or paste a message first.");
    return;
  }

  // show loading text, hide old result
  statusDiv.textContent = "Sending to AI model…";
  statusDiv.classList.remove("hidden");
  resultCard.classList.add("hidden");

  try {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    if (!res.ok) {
      throw new Error("Server error");
    }

    const data = await res.json();

    // label text + colour class
    if (data.label === 1) {
      predictionLabel.textContent = "⚠ Fraud / Scam message";
      predictionLabel.className = "prediction-label fraud";
      explanationP.textContent =
        "Do NOT click any links or share OTPs, passwords, or bank details. Verify this message with the official source.";
    } else if (data.label === 0) {
      predictionLabel.textContent = "✅ Genuine / Safe-looking message";
      predictionLabel.className = "prediction-label safe";
      explanationP.textContent =
        "This message looks safe based on our training data. Still, double-check before making any payment or sharing sensitive information.";
    } else {
      predictionLabel.textContent = "Result unavailable";
      predictionLabel.className = "prediction-label";
      explanationP.textContent = "";
    }

    // confidence text
    if (data.confidence !== undefined && data.confidence !== null) {
      confidenceDiv.textContent = `Model confidence: ${data.confidence}%`;
    } else {
      confidenceDiv.textContent = "";
    }

    resultCard.classList.remove("hidden");
  } catch (error) {
    console.error(error);
    alert("Unable to contact Jansuraksha AI backend. Please check if Flask is running.");
  } finally {
    statusDiv.classList.add("hidden");
  }
});
