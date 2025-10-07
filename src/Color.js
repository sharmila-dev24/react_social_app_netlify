import {useState} from 'react'
export default function Color(){
     const [color,setColor]=useState('')
      const [toggle,setToggle]=useState('black')
    
      function getColorHex(color){
        const ctx=document.createElement("canvas").getContext('2d')
        ctx.fillStyle=color
        return ctx.fillStyle
      }
      function toggleColor(){
         let changed_color=toggle==='black'?'white':'black'
         setToggle(changed_color)
      }
      return (
        <div className="row d-flex justify-content-center align-items-center m-5 w-25">
    
            <div className="border border-4 h-50 m-3" style={{backgroundColor:`${color}`,color:`${toggle}`}}>
              <p>{color}</p>
              <p>{color?getColorHex(color):null}</p>
            </div>
    
            <input 
             type="text" 
             value={color} 
             onChange={(e)=>setColor(e.target.value)}>
            </input>
    
            <button className="m-3" onClick={toggleColor}>Toggle Color</button>
    
        </div>
      );
    }
