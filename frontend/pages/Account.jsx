import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Acclog from "../components/Acclog.jsx";
import Adicionar from "../components/adicionar.jsx";
import Buscar from "../components/buscar.jsx";

const account = ({ user, setUser }) => {
  const { subpage, action } = useParams();
  if (!user) return <Navigate to={"/login"} />;

  const buttonclass = (button) => {
    let finalclassname =
      "flex cursor-pointer rounded-2xl border-2 bg-orange-300 px-8 py-2 shadow-md shadow-orange-300 transition hover:bg-orange-500";

    if (button === subpage) finalclassname += " bg-orange-500";

    return finalclassname;
  };

  return (
    <section className="bg-orange-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-4 py-8">
        <div className="flex">
          <Link to="/account/perfil" className={buttonclass("perfil")}>
            perfil
          </Link>
          <Link to="/account/adicionar" className={buttonclass("adicionar")}>
            adicionar moto
          </Link>
          <Link to="/account/buscar" className={buttonclass("buscar")}>
            buscar motos
          </Link>
        </div>
        <div className="w-full max-w-7xl">
          {subpage === "perfil" && <Acclog user={user} setUser={setUser} />}
          {subpage === "adicionar" && <Adicionar user={user} />}
          {subpage === "buscar" && <Buscar user={user} />}
        </div>
      </div>
    </section>
  );
};

export default account;
