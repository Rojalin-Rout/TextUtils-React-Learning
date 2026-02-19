// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Alert from './components/Alert.jsx'
import TextForm from './components/TextForm.jsx'
// import About from './components/About.jsx'
// import { Routes, Route } from "react-router-dom"

function App() {

  const [mode, setMode] = useState('light') // Whether dark mode is enabled or not
  const [themeColor, setThemeColor] = useState(null); // To change the textarea color in red, blue and green theme.

  const changeThemeColor = (color) => {
    if (mode !== 'dark') return;

    setMode('dark'); // force dark mode
    setThemeColor(color);
    document.body.style.backgroundColor = color;
    document.body.style.color = 'white'; // text white
    showAlert("Color theme applied", "success");
  };

  const [alert, setAlert] = useState(null)

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500)
  }

  const toggleMode = () => {
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = '#133052';
      showAlert("Dark mode has been enabled", "success");
      document.title = "TextUtils - Dark Mode";

      // To make a blink effect in the tab title to grab the attention of user.
      // setInterval(() => {
      //   document.title = "TextUtils is Amazing";
      // }, 2000);
      // setInterval(() => {
      //   document.title = "Install TextUtils Now";
      // }, 1500);
    }
    else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "success");
      document.title = "TextUtils - Light Mode";
    }
  }

  return (
    <>
      {/* <Navbar title="TextUtils" aboutText="About" /> */}
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} changeThemeColor={changeThemeColor} />

      <Alert alert={alert} />
        
      <div className="container">
        {/* <Routes> */}
          {/* <Route exact path="/about" element={<About/>}/> */}
          {/* <Route exact path='/' element={<TextForm showAlert={showAlert} heading="Enter the text to analyze below" mode={mode} themeColor={themeColor} />}/> */}
          <TextForm showAlert={showAlert} heading="Enter the text to analyze below" mode={mode} themeColor={themeColor} />
        {/* </Routes> */}
      </div>
    </>
  )
}

export default App