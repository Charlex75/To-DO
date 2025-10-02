const input = document.getElementById("nuevaTarea");
    const btnAgregar = document.getElementById("btnAgregar");
    const lista = document.getElementById("listaTareas");

    // Función para crear una tarea
    function crearTarea(texto) {
      const div = document.createElement("div");
      const label = document.createElement("span");
      label.textContent = texto;

      // Botón Completar
      const btnCompletar = document.createElement("button");
      btnCompletar.textContent = "Completar";
      btnCompletar.onclick = () => {
        label.classList.toggle("completada");
      };

      // Botón Eliminar
      const btnEliminar = document.createElement("button");
      btnEliminar.textContent = "Eliminar";
      btnEliminar.onclick = () => {
        lista.removeChild(div);
      };

      div.appendChild(label);
      div.appendChild(btnEliminar);
      div.appendChild(btnCompletar);
      lista.appendChild(div);
    }

    // Evento al hacer click en agregar
    btnAgregar.addEventListener("click", () => {
      const texto = input.value.trim();
      if (texto !== "") {
        crearTarea(texto + " ");
        input.value = "";
        input.focus();
      }
    });

    // Permitir Enter para agregar
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        btnAgregar.click();
      }
    });