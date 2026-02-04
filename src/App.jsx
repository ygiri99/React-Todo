import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Link } from 'react-router-dom';
import { Home } from './components/Home.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
      </Routes>
    <Footer/>
    </>
  )
}

export default App