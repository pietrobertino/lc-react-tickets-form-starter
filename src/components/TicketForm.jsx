import { useState } from "react";

const TicketForm = () => {

  const [name, setName] = useState("");
  const [language, setLanguage] = useState("");
  const [emergencyLevel, setEmergencyLevel] = useState("low");
  const [updates, setUpdates] = useState(false);
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault()
    console.log(name, language, emergencyLevel, updates, description)
  }

  return (
    <div className="container mt-4">
      <h2>Richiesta apertura Ticket</h2>
      <form className="p-4 border rounded bg-light"
        onSubmit={handleSubmit}>
        {/* Nome */}
        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input
            type="text"
            name="name"
            className="form-control"
            required
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        {/* Selezione linguaggio */}
        <div className="mb-3">
          <label className="form-label">Linguaggio di programmazione</label>
          <select
            name="language"
            className="form-select"
            value={language}
            onChange={e => setLanguage(e.target.value)}
          >
            <option value="HTML">HTML</option>
            <option value="CSS">CSS</option>
            <option value="JS">JavaScript</option>
            <option value="React">React</option>
            <option value="Express">Express</option>
            <option value="SQL">SQL</option>
          </select>
        </div>

        {/* Radio Urgenza */}
        <div className="mb-3">
          <label className="form-label">Livello di urgenza</label>
          <div>
            <div className="form-check">
              <input
                type="radio"
                name="urgency"
                value="low"
                id="urgencyLow"
                className="form-check-input"
                checked={emergencyLevel === "low"}
                onChange={e => setEmergencyLevel(e.target.value)}
              />
              <label className="form-check-label" htmlFor="urgencyLow">Bassa</label>
            </div>
            <div className="form-check">
              <input
                type="radio"
                name="urgency"
                value="medium"
                id="urgencyMedium"
                className="form-check-input"
                checked={emergencyLevel === "medium"}
                onChange={e => setEmergencyLevel(e.target.value)}


              />
              <label className="form-check-label" htmlFor="urgencyMedium">Media</label>
            </div>
            <div className="form-check">
              <input
                type="radio"
                name="urgency"
                value="high"
                id="urgencyHigh"
                className="form-check-input"
                checked={emergencyLevel === "high"}
                onChange={e => setEmergencyLevel(e.target.value)}

              />
              <label className="form-check-label" htmlFor="urgencyHigh">Alta</label>
            </div>
          </div>
        </div>

        {/* Checkbox aggiornamenti */}
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            name="updates"
            id="updates"
            className="form-check-input"
            checked={updates}
            onChange={() => setUpdates(!updates)}
          />
          <label className="form-check-label" htmlFor="updates">Ricevi aggiornamenti sulla richiesta</label>
        </div>

        {/* Descrizione problema */}
        <div className="mb-3">
          <label className="form-label">Descrizione del problema</label>
          <textarea
            name="description"
            className="form-control"
            rows="4"
            required
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        {/* Pulsante di invio */}
        <button type="submit" className="btn btn-primary">Invia richiesta</button>
      </form>
    </div>
  );
};

export default TicketForm;
