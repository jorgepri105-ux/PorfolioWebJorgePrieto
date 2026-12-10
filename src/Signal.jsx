import {useEffect,useRef,useState} from "react";
import "./sculpture.css";

export default function Signal({language}) {
  const canvas=useRef(null),controls=useRef(null);
  const [mode,setMode]=useState("shape"),[failed,setFailed]=useState(false);
  const es=language==="es";
  useEffect(()=>{
    let disposed=false,cleanup;
    import("./sculpture").then(({mountSculpture})=>{
      if(!disposed)cleanup=mountSculpture(canvas.current,controls);
    }).catch(()=>{if(!disposed)setFailed(true);});
    return ()=>{disposed=true;cleanup?.();};
  },[]);
  function select(value){setMode(value);controls.current?.setMode(value);}
  return <figure className="sculpture">
    <figcaption><strong>{es?"Escultura interactiva":"Interactive sculpture"}</strong><span>Three.js · WebGL</span></figcaption>
    <canvas ref={canvas} tabIndex={0} aria-label={es?"Nudo tridimensional. Usa las flechas para girar.":"3D knot. Use arrow keys to rotate."} aria-describedby="sculpt-help"/>
    {failed ? <p>{es?"Activa WebGL en el navegador para manipular la escultura.":"Enable WebGL in your browser to manipulate the sculpture."}</p> : <>
      <div className="sculpt-tools">
        <button type="button" aria-pressed={mode==="shape"} onClick={()=>select("shape")}>{es?"Moldear":"Sculpt"}</button>
        <button type="button" aria-pressed={mode==="rotate"} onClick={()=>select("rotate")}>{es?"Girar":"Rotate"}</button>
        <button type="button" onClick={()=>controls.current?.reset()}>{es?"Restablecer":"Reset"}</button>
      </div>
      <p id="sculpt-help">{mode==="shape" ? (es?"Pasa el cursor por el nudo o arrastra un tramo para moldearlo.":"Hover over the knot or drag a strand to reshape it.") : (es?"Arrastra para girar. También puedes usar las flechas sobre la figura.":"Drag to rotate. You can also focus the sculpture and use the arrow keys.")}</p>
    </>}
  </figure>;
}
