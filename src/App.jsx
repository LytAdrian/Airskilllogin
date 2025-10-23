import React, { useState } from 'react';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';

function App() {
  const [currentView, setCurrentView] = useState('login');

  return (
    <React.Fragment>
      {currentView === 'login' ? (
        <Login onNavigate={() => setCurrentView('register')} />
      ) : (
        <Register onNavigate={() => setCurrentView('login')} />
      )}
    </React.Fragment>
  );
}

export default App;
