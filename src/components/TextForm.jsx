import { useState } from "react"

export default function TextForm({heading, mode, showAlert, themeColor}) {
    //To change the textarea color in blue, green, and red theme.
    const isColoredDarkTheme =
        themeColor === '#0d6efd' || // blue
        themeColor === '#198754' || // green
        themeColor === '#dc3545';   // red


    const handleUpClick = () =>{
        // console.log("Uppercase was clicked: " + text)
        let newText = text.toUpperCase()
        setText(newText)
        showAlert("Converted to uppercase", "success")
    }

    const handleLoClick = () =>{
        let newText = text.toLowerCase()
        setText(newText)
        showAlert("Converted to lowercase", "success")
    }

    const handleClearClick = () =>{
        let newText = ""
        setText(newText)
        showAlert("Text cleared", "success")
    }

    const handleOnChange = (event) =>{
        // console.log("On Change")
        setText(event.target.value)
    }

    const handleCopy = () => {
        var text = document.getElementById("myBox")
        text.select()
        navigator.clipboard.writeText(text.value)
        showAlert("Copied to clipboard", "success")
    }

    const handleExtraSpace = () =>{
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
        showAlert("Extra spaces removed", "success")
    }
    
    const [text, setText] = useState('')
    // text = "new text"; // Wrong way to change the state
    // setText("new text"); // Correct way to cahnge the state


    // To fix the "1 word 0 character" bug. It will not show there is 1 word when the text box is empty.
    const wordCount = text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;

  return (
    <>
        <div className="container-fluid" style={{color: mode==='dark'?'white':'#133052'}}>
            <h1 className="my-3 text-start">{heading}</h1>
            <div className="mb-3 text-start">
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{
                    backgroundColor: mode === 'dark' ? isColoredDarkTheme ? 'white' : 'grey' : 'white',
                    color: mode === 'dark' ? isColoredDarkTheme ? '#133052' : 'white' : '#133052'
                    }} id="myBox" rows="8">
                </textarea>

                <button className="my-2 btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</button>
                <button className="my-2 mx-1 btn btn-primary" onClick={handleLoClick}>Convert to Lowercase</button>
                <button className="my-2 mx-1 btn btn-primary" onClick={handleCopy}>Copy Text</button>
                <button className="my-2 mx-1 btn btn-primary" onClick={handleExtraSpace}>Remove Extra Spaces</button>
                <button className="my-2 mx-1 btn btn-primary" onClick={handleClearClick}>Clear Text</button>
            </div>
        </div>
        <div className="container-fluid" style={{color: mode==='dark'?'white':'#133052'}}>
            <h2 className="text-start">Your Text Summary</h2>
            <p className="text-start">{wordCount} words and {text.length} characters</p>
            <p className="text-start">{0.008 * wordCount} Minutes read</p>
            <h3 className="text-start">Preview</h3>
            <p className="text-start">{text.length>0 ? text : 'Enter something in the text box above to preview it'}</p>
        </div>
    </>
  )
}