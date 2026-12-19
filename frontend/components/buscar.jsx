import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

function Buscar() {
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
    <div>
      <div className="max-w- mx-auto grid grid-cols-[repeat(auto-fit,minmax(225px,1fr))] gap-8 p-8">
        {motos.map((motos) => (
          <>
            <Link to={`/account/adicionar/new/${motos._id}`} className="">
              <img
                src={motos.photos[0]}
                alt="foto da moto"
                className="aspect-square rounded-2xl object-cover"
              />
              <h3 className="text-xl font-semibold">{motos.modelo}</h3>
              <p className="text-gray-800">
                moto com a placa {motos.placa} , Foi comprada a{" "}
                {motos.comprador} da cor {motos.cor} na data{" "}
                {new Date(motos.dtcomp).toLocaleDateString("pt-BR")}
              </p>
              {motos.vlvend !== null ? (
                <p>
                  {" "}
                  e foi vendida a {motos.vendida} por {motos.vlvend}R$
                </p>
              ) : (
                ""
              )}

              <span className="font-semibold">{motos.vlcomp}R$</span>
            </Link>
          </>
        ))}
      </div>
    </div>
  );
}

export default Buscar;
