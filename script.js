let materias = JSON.parse(localStorage.getItem('materias')) || [];

function renderMaterias() {
    const container = document.getElementById('materias-container');
    container.innerHTML = '';
    materias.forEach((materia, idx) => {
        const materiaDiv = document.createElement('div');
        materiaDiv.className = 'materia';

        const titleDiv = document.createElement('div');
        titleDiv.className = 'materia-title';
        titleDiv.innerHTML = `<strong>${materia.nombre}</strong>`;
        // Botones
        const btnsDiv = document.createElement('div');
        btnsDiv.innerHTML = `
            <button class="add-curso-btn" data-idx="${idx}">Agregar Curso</button>
            <button class="delete-materia-btn" data-idx="${idx}">Eliminar</button>
        `;
        titleDiv.appendChild(btnsDiv);
        materiaDiv.appendChild(titleDiv);

        // Cursos
        const cursosList = document.createElement('div');
        cursosList.className = 'cursos-list';
        materia.cursos.forEach((curso, cidx) => {
            const cursoDiv = document.createElement('div');
            cursoDiv.className = 'curso';
            cursoDiv.innerHTML = `
                <strong>${curso.nombre}</strong>
                <button class="edit-btn" data-midx="${idx}" data-cidx="${cidx}">Editar</button>
                <div class="curso-content">${curso.contenido}</div>
            `;
            cursosList.appendChild(cursoDiv);
        });
        materiaDiv.appendChild(cursosList);

        container.appendChild(materiaDiv);
    });
    MathJax.typesetPromise();
}

function saveMaterias() {
    localStorage.setItem('materias', JSON.stringify(materias));
}

function openModal(type, idx = null, cidx = null) {
    document.getElementById('modal').style.display = 'flex';
    document.getElementById('input-nombre').value = '';
    document.getElementById('input-curso').value = '';
    document.getElementById('input-curso').style.display = 'block';
    document.getElementById('modal-title').textContent = '';
    document.getElementById('input-nombre').style.display = 'block';

    if (type === 'materia') {
        document.getElementById('modal-title').textContent = 'Nueva Materia';
        document.getElementById('input-curso').style.display = 'none';
    }
    if (type === 'curso') {
        document.getElementById('modal-title').textContent = 'Nuevo Curso';
    }
    if (type === 'editar') {
        document.getElementById('modal-title').textContent = 'Editar Curso';
        document.getElementById('input-nombre').value = materias[idx].cursos[cidx].nombre;
        document.getElementById('input-curso').value = materias[idx].cursos[cidx].contenido;
    }

    document.getElementById('save-btn').onclick = function() {
        const nombre = document.getElementById('input-nombre').value.trim();
        const contenido = document.getElementById('input-curso').value.trim();

        if (type === 'materia') {
            if (!nombre) return alert('Pon un nombre a la materia.');
            materias.push({ nombre: nombre, cursos: [] });
        } else if (type === 'curso') {
            if (!nombre || !contenido) return alert('Completa los campos.');
            materias[idx].cursos.push({ nombre, contenido });
        } else if (type === 'editar') {
            if (!nombre || !contenido) return alert('Completa los campos.');
            materias[idx].cursos[cidx] = { nombre, contenido };
        }
        saveMaterias();
        renderMaterias();
        closeModal();
    };
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

document.getElementById('add-materia-btn').onclick = () => openModal('materia');
document.getElementById('close-modal').onclick = closeModal;

document.getElementById('materias-container').onclick = (e) => {
    if (e.target.classList.contains('add-curso-btn')) {
        const idx = e.target.getAttribute('data-idx');
        openModal('curso', idx);
    }
    if (e.target.classList.contains('edit-btn')) {
        const idx = e.target.getAttribute('data-midx');
        const cidx = e.target.getAttribute('data-cidx');
        openModal('editar', idx, cidx);
    }
    if (e.target.classList.contains('delete-materia-btn')) {
        const idx = e.target.getAttribute('data-idx');
        if (confirm('¿Eliminar esta materia?')) {
            materias.splice(idx, 1);
            saveMaterias();
            renderMaterias();
        }
    }
};

window.onclick = function(event) {
    if (event.target == document.getElementById('modal')) {
        closeModal();
    }
};

renderMaterias();