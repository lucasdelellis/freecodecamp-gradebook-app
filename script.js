function getAverage(scores) {
  const sum = scores.reduce((acum, val) => acum + val, 0);

  return scores.length ? sum / scores.length : 0;
}

function getGrade(score) {
  let grade;

  if (score === 100) {
    grade = "A++";
  } else if (score >= 90) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C";
  } else if (score >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }

  return grade;
}

function hasPassingGrade(score) {
  return getGrade(score) !== "F";
}

function studentMsg(totalScores, studentScore) {
  const avg = getAverage(totalScores);
  const grade = getGrade(studentScore);

  let msg = `Class average: ${avg}. Your grade: ${grade}.`;

  if (hasPassingGrade(studentScore)) {
    msg += " You passed the course.";
  } else {
    msg += " You failed the course.";
  }

  return msg;
}
