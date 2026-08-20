async function generate() {
  const text = document.getElementById('inputText').value;

  const res = await fetch('/api/flashcards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });

  const data = await res.json();
  const container = document.getElementById('flashcards');
  container.innerHTML = '';

  if (Array.isArray(data)) {
    data.forEach(card => {
      if (typeof card === 'string') {
        const div = document.createElement('div');
        div.className = 'flashcard';
        div.textContent = card;
        container.appendChild(div);
      } else {
        const div = document.createElement('div');
        div.className = 'flashcard';
        div.innerHTML = `<strong>Q:</strong> ${card.question}<br><em>A:</em> ${card.answer}`;
        container.appendChild(div);
      }
    });
  }
}
