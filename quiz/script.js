document.getElementById("submitBtn").addEventListener("click", function() {
  const respostasCorretas = {
    q1: "b",
    q2: "a",
    q3: "a",
    q4: "b",
    q5: "b"
  };

  let pontuacao = 0;
  let total = Object.keys(respostasCorretas).length;

  for (let pergunta in respostasCorretas) {
    const resposta = document.querySelector(`input[name="${pergunta}"]:checked`);
    if (resposta && resposta.value === respostasCorretas[pergunta]) {
      pontuacao++;
    }
  }

  const resultDiv = document.getElementById("result");
  resultDiv.textContent = `Você acertou ${pontuacao} de ${total} perguntas!`;

  if (pontuacao === total) {
    resultDiv.style.color = "#00ff99";
    resultDiv.textContent += " 🎉 Parabéns, você mandou muito bem!";
  } else if (pontuacao >= total / 2) {
    resultDiv.style.color = "#ffff00";
    resultDiv.textContent += " 😉 Bom desempenho!";
  } else {
    resultDiv.style.color = "#ff4444";
    resultDiv.textContent += " 😅 Que tal revisar um pouco mais?";
  }
});
