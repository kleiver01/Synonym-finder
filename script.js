const inputEl = document.getElementById("input");
const infoTextEl = document.getElementById("info-text");
const meaningContainerEl = document.getElementById("meaning-container");
const titleEl = document.getElementById("title");
const meaningEl = document.getElementById("meaning");

async function getSynonyms(word) {
  try {
    infoTextEl.style.display = "block";
    meaningContainerEl.style.display = "none";
    infoTextEl.innerText = `Buscando sinónimos de "${word}"...`;

    const url = `https://api.datamuse.com/words?rel_syn=${word}`;
    const result = await fetch(url).then((res) => res.json());

    infoTextEl.style.display = "none";
    meaningContainerEl.style.display = "block";

    titleEl.innerText = word;
    meaningEl.innerText =
      result.length > 0
        ? result.slice(0, 10).map((item) => item.word).join(", ")
        : "No se encontraron sinónimos";
  } catch (error) {
    console.error(error);
    infoTextEl.innerText = `Ocurrió un error, intenta más tarde`;
  }
}

inputEl.addEventListener("keyup", (e) => {
  if (e.target.value && e.key === "Enter") {
    getSynonyms(e.target.value);
  }
});
