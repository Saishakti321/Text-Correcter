import React from 'react'
import { useState } from 'react';

const TextForm = (props) => {
    
    const handleUpClick = () => {
        // console.log("Uppercase was clicked");
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to Uppercase!", "success")
        
    }
      const handleDownClick = () => {
        // console.log("Uppercase was clicked");
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to Lowercase!", "success")
        
    }
    const handleClearClick = () => {
        // console.log("Uppercase was clicked");
        let newText = "";
        setText(newText);
        props.showAlert("Text Cleared!", "success")
        
    }
     const handleOnChange = () => {
        setText(event.target.value);
        
        
    }
    const handleCopy = () =>{
      console.log("I am copy");
      let text = document.getElementById("mybox");
      text.select();
      navigator.clipboard.writeText(text.value);
      props.showAlert("Copied to Clipboard!", "success")
      
    }
    const handleExtraSpaces = () =>{
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "));
      props.showAlert("Removed Extra Spaces!", "success")
    }

const [text, setText] = useState("")
  return (
    <>
    <div className="container" style={{color: props.mode==='dark' ? 'white' : 'black'}}>
      <h1>{props.heading}</h1>
  <div className="mb-3">
   <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark' ? 'grey' : 'white', color: props.mode==='dark' ? 'white' : 'black'}} id="mybox" rows="8"></textarea>
  <button type="submit" className="btn btn-success mx-1" onClick={handleUpClick}>Convert to Uppercase</button>

  <button type="submit" className="btn btn-primary mx-1" onClick={handleDownClick}>Convert to Lowercase</button>
  <button type="submit" className="btn btn-secondary mx-1" onClick={handleClearClick}>Clear Text</button>
  <button type="submit" className="btn btn-primary mx-1" onClick={handleCopy}>Copy Text</button>
  <button type="submit" className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Remove extra spaces</button>
  </div>

    </div>
   

    <div className="container my-3" style={{color: props.mode==='dark' ? 'white' : 'black'}}>
        <h1>Your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} Minuites read</p>
        <h2>Preview</h2>
        <p>{text}</p>
        
    </div>
     </>
    
  );
};
 
export default TextForm;
