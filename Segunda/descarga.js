const btn = document.getElementById("btnDescargar");
const lista = document.getElementById("lista");

btn.addEventListener("click", async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await res.json();

    // Limpiar lista
    lista.innerHTML = "";

    // Mostrar solo los primeros 10
    data.slice(0, 10).forEach(todo => {
      const li = document.createElement("li");
      li.textContent = `${todo.id}. ${todo.title}`;
      lista.appendChild(li);
    });
  } catch (error) {
    console.error("Error al descargar:", error);
  }
});
