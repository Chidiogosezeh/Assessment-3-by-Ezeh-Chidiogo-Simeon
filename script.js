let students = [];

// Load from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
        renderStudents();
        updateAverage();
    }
});

const nameInput = document.getElementById('studentName');
const gradeInput = document.getElementById('studentGrade');
const addBtn = document.getElementById('addStudentBtn');
const errorMsg = document.getElementById('errorMsg');
const studentList = document.getElementById('studentList');
const averageGrade = document.getElementById('averageGrade');

// Event Handling: Add Student
addBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const grade = parseFloat(gradeInput.value);

    if (name === '') {
        showError('Student name must not be empty.');
        return;
    }
    if (isNaN(grade) || grade < 0 || grade > 100) {
        showError('Grade must be a number between 0 and 100.');
        return;
    }

    errorMsg.textContent = '';

    const student = { id: Date.now(), name, grade };
    students.push(student);

    saveToLocalStorage();
    renderStudents();
    updateAverage();

    nameInput.value = '';
    gradeInput.value = '';
});

// Event Handling: Delete Student using event delegation
studentList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const id = parseInt(e.target.dataset.id);
        students = students.filter(student => student.id !== id);
        
        saveToLocalStorage();
        renderStudents();
        updateAverage();
    }
});

function renderStudents() {
    studentList.innerHTML = '';
    const avg = calculateAverage();

    students.forEach((student, index) => {
        const tr = document.createElement('tr');
        
        if (student.grade > avg && students.length > 0) {
            tr.classList.add('above-average');
        }

        tr.innerHTML = `
            <td class="sn-col">${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td><button class="delete-btn" data-id="${student.id}">Delete</button></td>
        `;
        studentList.appendChild(tr);
    });
}

function updateAverage() {
    averageGrade.textContent = calculateAverage().toFixed(2);
}

function calculateAverage() {
    if (students.length === 0) return 0;
    const total = students.reduce((sum, student) => sum + student.grade, 0);
    return total / students.length;
}

function showError(message) {
    errorMsg.textContent = message;
}

function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}