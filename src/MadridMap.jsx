import Earth from "./Earth";
import { useEffect, useRef, useState } from "react";
import "./map.css";

const positions = { "Moncloa": [16,16], "Argüelles": [37,47.5], "Delicias": [67,87.5] };

export default function MadridMap({ rooms, onSelect, es }) {
  const ref = useRef(null);
  const started = useRef(false);
  const [city,setCity] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        setCity(true);
        observer.disconnect();
      }
    }, {threshold:0.45});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={'atlas' + (city ? ' in-city' : '')}>
    <div className="atlas-stage">
      <Earth city={city} />
      <div className="atlas-city" inert={!city}>
        <img src="/maps/madrid.webp" alt={es ? "Mapa de barrios de Madrid" : "Map of Madrid neighborhoods"} />
        {rooms.map(room => <button key={room.area} className="atlas-pin" style={{left:positions[room.area][0]+'%',top:positions[room.area][1]+'%'}} onClick={() => onSelect(room)} aria-label={room.area+' · '+room.price+' €'}><strong>{room.price} €</strong><small>{room.area}</small></button>)}
      </div>
    </div>
    <div className="atlas-footer"><span>{city ? 'Madrid' : (es ? 'Mundo' : 'World')}</span><button onClick={() => {started.current=true;setCity(!city);}}>{city ? (es ? 'Ver mundo' : 'World view') : (es ? 'Explorar Madrid' : 'Explore Madrid')}</button></div>
    <small className="atlas-credit">Natural Earth · Ayuntamiento de Madrid</small>
  </div>;
}
