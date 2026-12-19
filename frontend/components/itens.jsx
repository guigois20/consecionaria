import React from "react";

const itens = ({ motos }) => {
  return (
    <a href="/">
      {" "}
      <div className="flex flex-col gap-2">
        <img
          src={motos.photos[0]}
          alt={motos.modelo}
          className="aspect-square rounded-2xl object-cover"
        />
        <h3 className="text-xl font-semibold">
          {motos.modelo}-{motos.ano}
        </h3>
        <p className="text-gray-800">
          {motos.modelo} {motos.documento ? "tem documento e recibo" : ""}
          {" , "}
          {motos.multa ? `a moto tem multa` : `sem multa`}
          {" , "}
          {motos.descricao} placa da cidade de {motos.cidade}
          {" , "}
        </p>
        <p>
          <span className="font-semibold">{motos.vlestimado}R$</span>
        </p>
      </div>
    </a>
  );
};

export default itens;
