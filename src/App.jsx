import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import PoliticianCard from "./PoliticianCard";

function App() {
  const [politicians, setPoliticians] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3333/politicians")
      .then((res) => setPoliticians(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredSearch = useMemo(() => {
    return politicians.filter((p) => {
      const politiciansName = p.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const bioPoliticians = p.biography
        .toLowerCase()
        .includes(search.toLowerCase());
      return politiciansName || bioPoliticians;
    });
  }, [politicians, search]);

  return (
    <div className="container">
      <h1>POLITICIANS</h1>
      <input
        type="text"
        placeholder="cerca il politico"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      ></input>

      <div className="row">
        {filteredSearch.map((politic) => {
          return <PoliticianCard key={politic.id} {...politic} />;
        })}
      </div>
    </div>
  );
}

export default App;
