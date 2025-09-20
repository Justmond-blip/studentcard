import React from 'react';
import './StudentCard.css'; // We'll create this file next for styling

const StudentCard = ({ name, age, course }) => {
  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Course:</strong> {course}</p>
    </div>
  );
};

export default StudentCard;
