import React from "react";

const Homepage = () => {
  return (
    <div>
      <h1>Tiny Mixtape</h1>
      <div>
        <form>
          <label>Nom du destinataire: </label>
          <input
            type="text"
            name="Nom du destinataire"
            placeholder="Pour qui est la mixtape ?"
          />
          <label>Ajoute des liens Youtube: </label>
          <input
            type="link"
            name="Lien Youtube"
            placeholder="Colle le lien Youtube ici"
            required
          />
          <button>Ajouter des sons </button>
          <button type="submit">Crée ta mixtape</button>
        </form>
      </div>
    </div>
  );
};

export default Homepage;
