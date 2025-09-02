import React from "react";
import ColorButton from "./components/ColorButton";


function App() {
  const colors = ['red', 'green', 'blue', 'olive', 'grey', 'yellow', 'pink', 'purple', 'lavender', 'white','black']
  const [bgColor, setBgColor] = React.useState("white")
  return (
    <div className='w-screen h-screen ' style={{backgroundColor:bgColor}}>
      <div className="fixed bottom-5 text-center bg-gray-700 w-4/5 ml-[10%] rounded-lg">
        <ColorButton colors={colors} execOnClick={setBgColor}/>
      </div>
    </div>
  );
}

export default App;
