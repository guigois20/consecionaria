import React, { useEffect, useState } from "react";
import Itens from "../components/itens";
import axios from "axios";

const Home = () => {
  const [motos, setMotos] = useState([]);
  useEffect(() => {
    const axiosGet = async () => {
      const { data } = await axios.get("/places/");
      setMotos(data);
      console.log(data);
    };
    axiosGet();
  }, []);
  return (
    <section>
      <div className="max-w- mx-auto grid grid-cols-[repeat(auto-fit,minmax(225px,1fr))] gap-8 p-8">
        {motos.map((motos) => (
          <Itens {...{ motos }} key={motos._id} />
        ))}
      </div>
    </section>
  );
};

export default Home;
