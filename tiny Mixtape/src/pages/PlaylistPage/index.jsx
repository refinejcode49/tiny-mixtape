import React from "react";
import { Link } from "react-router-dom";

const PlaylistPage = () => {
  return (
    <div>
      PlaylistPage
      <Link to="/">
        <button>Create a new mixtape</button>
      </Link>
    </div>
  );
};

export default PlaylistPage;
