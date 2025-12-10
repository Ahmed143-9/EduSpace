import React from 'react';
import './App.css';
import Header from '../../../components/common/Header/Header';
import Footer from '../../../components/common/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="container">
          <h1>Welcome to EduSpace</h1>
          <p>Your learning platform</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;