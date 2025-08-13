document.addEventListener("DOMContentLoaded", () => {
  // Starter Facebook Marketing Tips
  const starterTips = [
    "Post consistently on your page",
    "Use short engaging videos",
    "Respond to comments within 24 hours",
    "Use clear call-to-actions in posts",
    "Analyze reach and engagement weekly",
    "Use carousel posts to showcase products",
    "Leverage Facebook groups related to your niche",
    "Pin important posts to top of page",
    "Use storytelling in captions",
    "Boost top-performing posts for wider reach"
  ];

  // Render tips
  const tipsList = document.getElementById("tips-list");
  starterTips.forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });

  // AI Content Generation
  const generateBtn = document.getElementById("generate-btn");
  const aiInput = document.getElementById("ai-input");
  const aiOutput = document.getElementById("ai-output");

  generateBtn.addEventListener("click", async () => {
    const topic = aiInput.value.trim();
    if (!topic) return alert("Please enter a topic!");
    aiOutput.textContent = "Generating...";

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: topic })
      });
      const data = await response.json();
      aiOutput.textContent = data.text || "No response from API.";
    } catch (err) {
      aiOutput.textContent = "Error generating content.";
    }
  });
});