async function analyzeChat() {
  const messages = [
    "User: Hey, I’ve been waiting for 2 days",
    "Support: Sorry, checking now",
    "User: This is frustrating"
  ];

  const res = await fetch("/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ messages })
  });

  const data = await res.json();

  const outputDiv = document.getElementById("output");

  if (!data.summary) {
    outputDiv.innerText = "Error parsing AI response";
    return;
  }

  outputDiv.innerHTML = `
    <h3>Summary</h3>
    <p>${data.summary}</p>

    <h3>Sentiment</h3>
    <p>${data.sentiment}</p>

    <h3>Suggested Replies</h3>
    <ul>
      ${data.suggested_replies.map(r => `<li>${r}</li>`).join("")}
    </ul>
  `;
}