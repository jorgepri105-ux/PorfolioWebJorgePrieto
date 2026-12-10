import { useState } from "react";

const rooms = [
  { area: "Argüelles", price: 520, es: "Habitación con balcón", en: "Room with a balcony", people: 2 },
  { area: "Moncloa", price: 640, es: "Habitación junto al campus", en: "Room near campus", people: 3 },
  { area: "Delicias", price: 480, es: "Habitación con patio", en: "Room with a courtyard", people: 2 },
];

export default function EdenDemo({ language }) {
  const es = language === "es";
  const [budget, setBudget] = useState(700);
  const [saved, setSaved] = useState([]);
  const [onlySaved, setOnlySaved] = useState(false);
  const [selected, setSelected] = useState(null);
  const visible = rooms.filter(room => room.price <= budget && (!onlySaved || saved.includes(room.area)));
  function toggle(area) {
    setSaved(previous => previous.includes(area) ? previous.filter(value => value !== area) : [...previous, area]);
  }
  return <section className="eden-preview" aria-label={es ? "Demo de Edén" : "Edén demo"}>
    <header><strong>Edén</strong><small>{es ? "Demo · Datos ficticios" : "Demo · Sample data"}</small></header>
    {selected ? <div className="room-detail">
      <button onClick={() => setSelected(null)}>← {es ? "Volver al listado" : "Back to listings"}</button>
      <h4>{selected[language]}</h4><p>{selected.area} · Madrid</p>
      <p>{selected.price} € / {es ? "mes" : "month"}</p>
      <p>{es ? "Personas que ya viven en el piso" : "Current flatmates"} · {selected.people}</p>
      <button aria-pressed={saved.includes(selected.area)} onClick={() => toggle(selected.area)}>{saved.includes(selected.area) ? (es ? "Quitar de guardados" : "Remove from saved") : (es ? "Guardar habitación" : "Save room")}</button>
    </div> : <>
      <div className="demo-tabs">{[false,true].map(value => <button key={String(value)} aria-pressed={onlySaved === value} onClick={() => setOnlySaved(value)}>{value ? (es ? "Guardados" : "Saved") + ' (' + saved.length + ')' : (es ? "Mercado" : "Browse")}</button>)}</div>
      <label>{es ? "Precio máximo" : "Maximum rent"} <b>{budget} €</b><input type="range" min="450" max="700" step="10" value={budget} onChange={event => setBudget(Number(event.target.value))}/></label>
      <div className="room-list">{visible.map(room => <button key={room.area} onClick={() => setSelected(room)}><span><strong>{room[language]}</strong><small>{room.area} · Madrid</small></span><b>{room.price} € ›</b></button>)}</div>
      {!visible.length && <p role="status">{es ? "No hay habitaciones que coincidan con esta selección." : "No rooms match this selection."}</p>}
    </>}
  </section>;
}
