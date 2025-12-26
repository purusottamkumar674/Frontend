import React, { useEffect, useState } from 'react';

const Navbar = () => {
  const [isShrunk, setIsShrunk] = useState(false);
  const [getBtnText, setGetBtnText] = useState('Get in Touch');

  useEffect(() => {
    const handleScroll = () => {
      setIsShrunk(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetBtnClick = () => {
    setGetBtnText(getBtnText === 'Get in Touch' ? 'Clicked!' : 'Get in Touch');
  };

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${isShrunk ? 'shrink' : ''}`}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Provisioning Tech</a>
        <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav me-3">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Home</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Home 1</a></li>
                <li><a className="dropdown-item" href="#">Home 2</a></li>
                <li><a className="dropdown-item" href="#">Home 3</a></li>
                <li><a className="dropdown-item" href="#">Home 4</a></li>
                <li><a className="dropdown-item" href="#">Home 5</a></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Service</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Service 1</a></li>
                <li><a className="dropdown-item" href="#">Service 2</a></li>
                <li><a className="dropdown-item" href="#">Service 3</a></li>
                <li><a className="dropdown-item" href="#">Service 4</a></li>
                <li><a className="dropdown-item" href="#">Service 5</a></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Product</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Product 1</a></li>
              </ul>
            </li>
            <li className="nav-item"><a className="nav-link" href="#">About</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Community</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Career</a></li>
          </ul>
          <div className="d-flex gap-2">
            <button className="program-btn">Program</button>
            <button className="get-btn" onClick={handleGetBtnClick}>{getBtnText}</button>
            <button className={`openai-btn ${isShrunk ? 'd-inline-block' : 'd-none'}`}>OpenAI</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;