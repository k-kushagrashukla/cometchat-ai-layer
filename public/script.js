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

  document.getElementById("output").innerText = data.result;
}