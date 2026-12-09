// Encontrar la palabra más larga de un texto con Sliding Window

function findLongestWord(text) {
  // Dividimos el texto en palabras
  const words = text.split(' ');

  let longestWord = '';

  // La "ventana" es de una palabra y se va deslizando por el arreglo
  for (let i = 0; i < words.length; i++) {
    // Quitamos signos de puntuación para que no cuenten como letras
    const word = words[i].replace(/[.,;:!?¡¿"()]/g, '');

    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}

const text = 'JavaScript es un lenguaje de programación increíble para aprender.';
console.log(findLongestWord(text)); // "programación"

console.log(findLongestWord('Hola mundo')); // "Hola" (si empatan, se queda la primera)
console.log(findLongestWord('El murciélago comía extraordinariamente rápido.')); // "extraordinariamente"
console.log(findLongestWord('')); // "" (texto vacío)
