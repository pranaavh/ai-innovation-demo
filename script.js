function openChatGPT() {
  const department = document.getElementById("department").value.trim();
  const role = document.getElementById("role").value.trim();

  if (!department || !role) {
    alert("Please enter both Department and Job Role");
    return;
  }

  const prompt = `
You are an expert career mentor.

Create a clear and practical 2-month (8-week) preparation roadmap.

Student Background:
- Bachelor's Department: ${department}

Target Job Role:
- ${role}

For each week include:
- What to learn
- Tools or technologies
- Practice or mini-project ideas

Keep it beginner-friendly, concise, and actionable.
`;

  const chatgptUrl =
    "https://chat.openai.com/?q=" + encodeURIComponent(prompt);

  window.open(chatgptUrl, "_blank");
}
