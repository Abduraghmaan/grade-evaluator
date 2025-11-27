const scores = [95, 82, 67, 58, 74, 88, 91, 45, 100, 79, 69, 84, 90, 60, 55, 76, 87, 92, 33, 100];

document.getElementById('scores').textContent = scores.join(',');

const gradeCounts = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    F: 0
};


function getGrade(score) {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    if (score >= 50) return 'E';
    return 'F';
}


for (let score of scores) {
    const grade = getGrade(score);
    gradeCounts[grade]++;
}


let summaryHTML = '';
for (let grade in gradeCounts) {
    summaryHTML += `<p>${grade}: ${gradeCounts[grade]} student(s)</p>`;
}


const gradeRequirements = {
    A: '90 - 100',
    B: '80 - 89',
    C: '70 - 79',
    D: '60 - 69',
    E: '50 - 59',
    F: '0 - 49'
};


let requirementsHTML = '<h3>Grade Requirements:</h3>';
for (let grade in gradeRequirements) {
    requirementsHTML += `<p><strong>${grade}</strong> = <strong>${gradeRequirements[grade]}</strong>.</p>`;
}


document.getElementById('gradeRequirements').innerHTML = requirementsHTML;

document.getElementById('gradeSummary').innerHTML = summaryHTML;
