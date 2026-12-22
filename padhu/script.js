
const subjects = [
    "EMI", "AWP", "MPMC", "ADICA", "PYTHON",
    "ITC", "DTI", "MEFA", "AWP LAB", "ADICA LAB"
];

const students = [
    {
        roll: 101,
        name: "Ravi",
        marks: [85, 78, 90, 65, 72, 88, 95, 80, 76, 89]
    },
    {
        roll: 102,
        name: "Sita",
        marks: [90, 82, 75, 30, 88, 70, 92, 65, 80, 85]
    },
    {
        roll: 103,
        name: "Rahul",
        marks: [25, 45, 60, 20, 35, 55, 75, 80, 30, 65]
    },
    {
        roll: 104,
        name: "Priya",
        marks: [95, 88, 92, 90, 85, 94, 96, 89, 91, 93]
    }
];

const heading = document.getElementById("tableHeading");
const resultBody = document.getElementById("resultBody");

heading.innerHTML = `
    <th>Roll No</th>
    <th>Name</th>
    ${subjects.map(subject => `<th>${subject}</th>`).join("")}
    <th>Total</th>
    <th>Result</th>
`;

students.forEach(student => {

    let total = 0;
    let failed = false;

    let subjectCells = student.marks.map(mark => {

        total += mark;

        if (mark < 35) {
            failed = true;
            return `<td class="fail">${mark} - FAIL</td>`;
        } else {
            return `<td class="pass">${mark} - PASS</td>`;
        }

    }).join("");

    let overallResult = failed ? "FAIL" : "PASS";

    resultBody.innerHTML += `
        <tr>
            <td>${student.roll}</td>
            <td>${student.name}</td>
            ${subjectCells}
            <td class="total">${total}/1000</td>
            <td class="${failed ? 'fail' : 'pass'}">
                ${overallResult}
            </td>
        </tr>
    `;
});
