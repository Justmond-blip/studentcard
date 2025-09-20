import React from 'react';
import StudentCard from './StudentCard';

function App() {
  return (
    <div style={styles.container}>
      <StudentCard name="dae Toribio" age={22} course="The Va" />
      <StudentCard name="Nash Valencia" age={21} course="Gta scammer" />
      <StudentCard name="Ralph ken siron" age={35} course="Valo boy" />
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    padding: '20px',
  }
};

export default App;

