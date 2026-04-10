import React from 'react';
import './App.css';
import Head from './components/Head/Head';
import Main from './components/main/main';
import Footer from './components/Footer/Footer';

function App() {
    return (
        <div className="App">
            <Head />
            <Main />
            <Footer />
        </div>
    );
}

export default App;