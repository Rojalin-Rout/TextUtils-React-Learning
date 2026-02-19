import { Link } from "react-router-dom";
import PropTypes from 'prop-types';


export default function Navbar({title = "Set title here", aboutText = "About", mode, toggleMode, changeThemeColor}) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${mode} bg-${mode}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{title}</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            {/* <li className="nav-item">
              <Link className="nav-link" to="/about">{aboutText}</Link>
            </li> */}
          </ul>
          {/* <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form> */}

          <div className={`form-check form-switch text-${mode==='light' ? 'dark' : 'light'}`}>
            <input className="form-check-input" onClick={toggleMode} type="checkbox" role="switch" id="switchCheckDefault"/>
            <label className="form-check-label" htmlFor="switchCheckDefault">Enable Dark Mode</label>
          </div>

          <div className="dropdown mx-3">
            <button
              className={`btn btn-${mode === 'light' ? 'secondary' : 'light'} dropdown-toggle`}
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              disabled={mode === 'light'}
              style={{
                opacity: mode === 'light' ? 0.6 : 1,
                cursor: mode === 'light' ? 'not-allowed' : 'pointer'
              }}
              title={mode === 'light' ? 'Enable Dark Mode first' : 'Choose theme color'}
            >
              Theme
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <button
                  className="dropdown-item d-flex align-items-center"
                  onClick={() => changeThemeColor('#0d6efd')}
                >
                  <span className="bg-primary rounded-circle me-2"
                    style={{ width: '12px', height: '12px' }}></span>
                  Blue Dark
                </button>
              </li>

              <li>
                <button
                  className="dropdown-item d-flex align-items-center"
                  onClick={() => changeThemeColor('#198754')}
                >
                  <span className="bg-success rounded-circle me-2"
                    style={{ width: '12px', height: '12px' }}></span>
                  Green Dark
                </button>
              </li>

              <li>
                <button
                  className="dropdown-item d-flex align-items-center"
                  onClick={() => changeThemeColor('#dc3545')}
                >
                  <span className="bg-danger rounded-circle me-2"
                    style={{ width: '12px', height: '12px' }}></span>
                  Red Dark
                </button>
              </li>

              <li>
                <button
                  className="dropdown-item d-flex align-items-center"
                  onClick={() => changeThemeColor('#3d3e3e')}
                >
                  <span className="bg-dark rounded-circle me-2"
                    style={{ width: '12px', height: '12px' }}></span>
                  Grey Dark
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </nav>
  )
}


// PropTypes Example
Navbar.prototype = {
  title: PropTypes.string.isRequired,
  aboutText: PropTypes.string.isRequired
}