import React from 'react';

function Examination() {
  // Example exam data (replace this with your actual data)
  const examData = [
    { date: '13 May 2022', time: '09-12 AM', subject: 'Computer Network', room: '38-718' },
    { date: '16 May 2022', time: '09-12 AM', subject: 'Data Base Management Systems', room: '38-718' },
    { date: '18 May 2022', time: '09-12 AM', subject: 'Mathematical Engineering', room: '38-718' },
    { date: '20 May 2022', time: '09-12 AM', subject: 'Computer Architecture', room: '38-718' },
    { date: '23 May 2022', time: '09-12 AM', subject: 'Data Structures', room: '38-718' },
  ];

  return (
    <div className="exam timetable">
      <h2>Exam Available</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Subject</th>
            <th>Room no.</th>
          </tr>
        </thead>
        <tbody>
          {examData.map((exam, index) => (
            <tr key={index}>
              <td>{exam.date}</td>
              <td>{exam.time}</td>
              <td>{exam.subject}</td>
              <td>{exam.room}</td>
            </tr>
          ))}
          
        </tbody>
      </table>
    </div>
  );
}

export default Examination;
