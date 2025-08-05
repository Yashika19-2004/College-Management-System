// TimeTable.js

import React from 'react';

const TimeTable = () => {
  return (
    <div className="timetable active" id="timetable">
      <div>
        <span id="prevDay">&lt;</span>
        <h2>Today's Timetable</h2>
        <span id="nextDay">&gt;</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Time</th>
            <th>Room No.</th>
            <th>Subject</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>9:00 AM</td>
            <td>101</td>
            <td>Mathematics</td>
            <td>Type</td>
          </tr>
          <tr>
            <td>11:00 AM</td>
            <td>102</td>
            <td>Computer Science</td>
            <td>Lab</td>
          </tr>
          {/* Add more rows as needed */}
        </tbody>
      </table>
    </div>
  );
}

export default TimeTable;
