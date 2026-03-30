const form = document.getElementById('note-form');
const input = document.getElementById('note-input');
const list = document.getElementById('notes-list');

// Получаем данные
function getNotes() {
    return JSON.parse(localStorage.getItem('zhak_notes') || '[]');
}

// Сохраняем данные
function saveNotes(notes) {
    localStorage.setItem('zhak_notes', JSON.stringify(notes));
    render();
}

// Рендер списка
function render() {
    const notes = getNotes();
    list.innerHTML = notes.map((note, index) => `
        <div class="note-item card">
            <span>${note}</span>
            <div class="actions">
                <button class="button clear icon-only" onclick="editNote(${index})">✏️</button>
                <button class="button error icon-only" onclick="deleteNote(${index})">🗑️</button>
            </div>
        </div>
    `).join('');
}

// Добавление
form.addEventListener('submit', e => {
    e.preventDefault();
    const notes = getNotes();
    notes.push(input.value);
    saveNotes(notes);
    input.value = '';
});

// Удаление
window.deleteNote = (index) => {
    const notes = getNotes();
    notes.splice(index, 1);
    saveNotes(notes);
};

// Редактирование
window.editNote = (index) => {
    const notes = getNotes();
    const newText = prompt('Измени заметку:', notes[index]);
    if (newText !== null && newText.trim() !== "") {
        notes[index] = newText.trim();
        saveNotes(notes);
    }
};

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(console.error);
}

render();