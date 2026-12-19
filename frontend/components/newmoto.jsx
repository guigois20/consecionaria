import React, { useEffect, useState } from "react";
import { movenext, hoje, useAno } from "../scripts/movenext.js";
import { Navigate, useParams } from "react-router-dom";
import axios from "axios";
import Photos from "./photos.jsx";

const newmoto = ({ user }) => {
  // console.log("usuario : ", user._id);

  const [btnvendida, setbtnvendida] = useState(false);
  const [jogoderoda, setjogoderoda] = useState(false);
  const [modelo, setmodelo] = useState("biz");
  const [cc, setcc] = useState("100");
  const [versao, setversao] = useState("i");
  const [letra, setletra] = useState("");
  const [numero, setnumero] = useState("");
  const [cidade, setcidade] = useState("");
  const [uf, setuf] = useState("SE");
  const [km, setkm] = useState("0");
  const [cor, setcor] = useState("preta");
  const [modeloEditado, setModeloEditado] = useState(false);
  const [comprador, setcomprador] = useState("");
  const [refcomprador, setrefcomprador] = useState("");
  const [dtcomp, setdtcomp] = useState(hoje);
  const [vlcomp, setvlcomp] = useState("");

  const [vendida, setvendida] = btnvendida ? useState(null) : useState("");
  const [refvendida, setrefvendida] = btnvendida
    ? useState(null)
    : useState("");
  const [dtvend, setdtvend] = btnvendida ? useState(null) : useState(hoje);
  const [vlvend, setvlvend] = btnvendida ? useState(null) : useState("");

  const [multa, setMulta] = useState(false);
  const [documento, setDocumento] = useState(false);
  const [descricao, setDescricao] = useState("");
  const [vlestimado, setvlestimado] = useState();

  const [photolink, setPhotolink] = useState("");
  const [photo, setPhoto] = useState([]);
  const [redirect, setredirect] = useState(false);

  const { id } = useParams();

  const {
    anofabricado,
    anomodelo,
    setAnofabricado,
    setAnomodelo,
    handleAnoFabricadoChange,
    handleAnoModeloChange,
  } = useAno();

  useEffect(() => {
    if (id) {
      const axiosGet = async () => {
        const { data } = await axios.get(`/places/${id}`);

        const [m = "biz", c = "100", v = "i"] = (data.modelo ?? "").split(" ");
        const [l = "", n = ""] = (data.placa ?? "").split("-");
        const [cid = "", u = "SE"] = (data.cidade ?? "").split("/");
        const [af = "2010", am = "2010"] = (data.ano ?? "").split("/");
        setjogoderoda(data.jogoderoda);
        setmodelo(m);
        setcc(c);
        setversao(v);
        setletra(l);
        setnumero(n);
        setcidade(cid);
        setuf(u);
        setkm(data.km);
        setcor(data.cor);
        setMulta(data.multa);
        setDocumento(data.docuumento);
        setDescricao(data.descricao);
        setvlestimado(data.vlestimado);
        setcomprador(data.comprador);
        setrefcomprador(data.refcomprador);
        setdtcomp(data.dtcomp?.slice(0, 10) ?? "");
        setvlcomp(data.vlcomp);
        setvendida(data.vendida);
        setrefvendida(data.refvendida);
        setdtvend(data.dtvend?.slice(0, 10) ?? "");
        setvlvend(data.vlvend);

        setPhoto(data.photos);

        setAnofabricado(af);
        setAnomodelo(am);
        setbtnvendida(Boolean(data.indisponivel));
      };
      console.log(id);
      axiosGet();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const placa = `${letra}-${numero}`;
    const cidader = `${cidade}/${uf}`;
    const modelor = `${modelo} ${cc} ${versao}`;
    const anos = `${anofabricado}/${anomodelo}`;
    const moto = {
      modelor,
      cidader,
      placa,
      km,
      cor,
      ano: anos,
      comprador,
      refcomprador,
      dtcomp,
      vlcomp,
      vendida,
      refvendida,
      dtvend,
      vlvend,
      photolink,
      btnvendida,
    };
    if (
      modelor
      //  &&
      // placa &&
      // cidader &&
      // km &&
      // cor &&
      // comprador &&
      // refcomprador &&
      // dtcomp &&
      // vlcomp &&
      // photolink.length > 0
    ) {
      try {
        const _id = user._id;
        if (id) {
          try {
            const modifieldMoto = await axios.put(`/places/${id}`, {
              modelo: modelor,
              cidade: cidader,
              placa,
              km,
              cor,
              ano: anos,
              comprador,
              refcomprador,
              dtcomp,
              vlcomp,
              vendida,
              refvendida,
              dtvend,
              vlvend,
              photos: photo,
              indisponivel: btnvendida,
              multa,
              documento,
              descricao,
              vlestimado,
            });
            console.log(modifieldMoto);
          } catch (error) {
            console.error("erro ao atualizar moto", JSON.stringify(error));
            alert("erro ao atualizar moto");
          }
        } else {
          try {
            const newmoto = await axios.post("/places", {
              owner: _id,
              modelo: modelor,
              cidade: cidader,
              placa,
              km,
              cor,
              ano: anos,
              comprador,
              refcomprador,
              dtcomp,
              vlcomp,
              vendida,
              refvendida,
              dtvend,
              vlvend,
              photos: photo,
              indisponivel: btnvendida,
              multa,
              documento,
              descricao,
              vlestimado,
            });
            console.log(newmoto);
          } catch (error) {
            console.error("erro ao criar moto", JSON.stringify(error));
            alert("erro ao cadastrar moto");
          }
        }

        alert(JSON.stringify(moto, null, 2));
        setredirect(true);
      } catch (error) {
        console.error("erro ao ao cadastrar", JSON.stringify(error));
        alert("erro ao cadastrar moto");
      }
    } else {
      alert("preencha todas as informaçoes");
    }
  };
  if (redirect) return <Navigate to={"/account/adicionar"} />;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-7xl flex-col items-center justify-center rounded-2xl border-2 border-gray-400 shadow-md shadow-orange-300"
    >
      <div className="flex w-full max-w-7xl flex-col items-center justify-center gap-8 shadow-gray-700">
        <div className="flex w-full max-w-7xl flex-col items-center justify-center rounded-2xl bg-orange-100 p-6">
          <h1>Cadastrar modelo</h1>

          <div className="input-box flex w-full flex-col justify-center gap-2 rounded-2xl p-4 pl-20">
            <label htmlFor="modelo">Qual é o modelo:</label>
            <div className="modelo flex flex-row">
              <select
                name="modelo"
                id="modelo"
                title="Modelo da motocicleta "
                value={modelo}
                onInput={(e) => {
                  setmodelo(e.target.value);
                }}
                className="flex flex-row rounded-2xl border text-center"
              >
                <option value="biz">Biz</option>
                <option value="pop">Pop</option>
                <option value="start">Start</option>
                <option value="fan">Fan</option>
                <option value="titan">Titan</option>
                <option value="bros">Bros</option>
                <option value="xre">Xre</option>
                <option value="shineray">Shineray</option>
              </select>
              <select
                name="cc"
                value={cc}
                onInput={(e) => {
                  setcc(e.target.value);
                }}
                id="cc"
                title="Cilindrada em cc"
                className="flex flex-row rounded-2xl border text-center"
              >
                <option value="100">100</option>
                <option value="110">110</option>
                <option value="125">125</option>
                <option value="150">150</option>
                <option value="160">160</option>
                <option value="190">190</option>
                <option value="50">50</option>
              </select>
              <select
                name="versao"
                id="versao"
                value={versao}
                onInput={(e) => {
                  setversao(e.target.value);
                }}
                title="Versão da motocicleta"
                className="flex flex-row rounded-2xl border"
              >
                <option value="i">i</option>
                <option value="ks">KS</option>
                <option value="es">ES</option>
                <option value="esd">ESD</option>
                <option value="ex">EX</option>
              </select>
            </div>
            <label htmlFor="placa">Placa :</label>
            <div className="placa">
              <input
                className="rounded-2xl border text-center"
                type="text"
                name="letra"
                id="letra"
                placeholder="letra"
                value={letra}
                onInput={(e) => {
                  movenext(e.target, "numeros");
                }}
                onChange={(e) => {
                  setletra(e.target.value);
                }}
                size="3"
                maxLength="3"
              />
              -
              <input
                className="rounded-2xl border text-center"
                type="text"
                name="numeros"
                id="numeros"
                placeholder="numeros"
                size="4"
                maxLength="4"
                value={numero}
                onInput={(e) => {
                  movenext(e.target, "uf");
                }}
                onChange={(e) => {
                  setnumero(e.target.value);
                }}
              />
              <select
                name="uf"
                id="uf"
                title="uf"
                className="rounded-2xl border text-center"
                value={uf}
                onChange={(e) => {
                  setuf(e.target.value);
                }}
              >
                <option value="SE">SE</option>
                <option value="BA">BA</option>
                <option value="AL">AL</option>
              </select>
            </div>
            <label htmlFor="cidade">cidade</label>
            <div className="cidade">
              <input
                className="rounded-2xl border text-center"
                type="text"
                name="cidade"
                id="cidade"
                value={cidade}
                onInput={(e) => {
                  setcidade(e.target.value.toUpperCase());
                }}
                placeholder="qual é a cidade"
              />
              km :
              <input
                className="max-w-24 rounded-2xl border text-center"
                type="number"
                name="km"
                id="km"
                placeholder="km"
                value={km}
                onChange={(e) => {
                  setkm(e.target.value);
                }}
                maxLength="7"
                step="1000"
              />
            </div>
            <label htmlFor="cor">cor</label>
            <div className="cor">
              <select
                name="cor"
                value={cor}
                onChange={(e) => {
                  setcor(e.target.value);
                }}
                id="cor"
                className="rounded-2xl border text-center"
              >
                <option value="preta">Preta</option>
                <option value="vermelha">Vermelha</option>
                <option value="azul">Azul</option>
                <option value="branca">Branca</option>
                <option value="prata">Prata</option>
                <option value="verde">Verde</option>
                <option value="amarela">Amarela</option>
                <option value="laranja">Laranja</option>
                <option value="roxa">Roxa</option>
                <option value="rosa">rosa</option>
              </select>
            </div>
            <label htmlFor="anos"></label>
            <div className="anos">
              Ano fabricado
              <input
                className="rounded-2xl border text-center"
                type="number"
                name="ano fabricado"
                id="anofabricado"
                min="1985"
                max="2099"
                step="1"
                value={anofabricado}
                onChange={handleAnoFabricadoChange}
                title="anofabricado"
              />
              Ano modelo
              <input
                className="rounded-2xl border text-center"
                type="number"
                name="ano modelo"
                id="anomodelo"
                min="1985"
                max="2099"
                step="1"
                value={anomodelo}
                onChange={handleAnoModeloChange}
                title="anomodelo"
              />
            </div>
            <div>
              <h1></h1>
            </div>
            <label htmlFor="comprador">A moto foi comprada a:</label>
            <div>
              <label htmlFor="vlestimado">valor de venda : </label>
              <input
                className="rounded-2xl border p-2 text-center"
                type="number"
                name="vlestimado"
                id="vlestimado"
                size="6"
                min="2000"
                value={vlestimado}
                onChange={(e) => {
                  setvlestimado(e.target.value);
                }}
                placeholder="valor estimado"
                step="any"
                title="vlestimado"
              />
            </div>
            <div className="comprada gap-8">
              <input
                className="m-2 rounded-2xl border p-2 text-center"
                type="text"
                name="comprador"
                id="comprador"
                value={comprador}
                onInput={(e) => setcomprador(e.target.value.toUpperCase())}
                placeholder="comprador"
              />
              <input
                className="rounded-2xl border p-2 text-center"
                type="text"
                name="refcomprador"
                id="refcomprador"
                value={refcomprador}
                onInput={(e) => setrefcomprador(e.target.value.toUpperCase())}
                placeholder="referencia comprador"
              />
              <div className="data comprada">
                <input
                  className="m-2 rounded-2xl border p-2 text-center"
                  type="date"
                  name="data comprada"
                  id="dtcomp"
                  value={dtcomp}
                  onChange={(e) => {
                    setdtcomp(e.target.value);
                  }}
                  title="dtcomp"
                />
                <input
                  className="rounded-2xl border p-2 text-center"
                  type="number"
                  name="preco comprada"
                  id="vlcomp"
                  size="6"
                  min="2000"
                  value={vlcomp}
                  onChange={(e) => {
                    setvlcomp(e.target.value);
                  }}
                  placeholder="valor comprada"
                  step="any"
                  title="preco comprada"
                />
              </div>
            </div>

            <div>
              <h1></h1>
            </div>
            <div className="dadosvendida gap-2">
              <label htmlFor="vendida">
                A moto foi vendida
                <input
                  className="gap-2 rounded-2xl border text-center"
                  type="checkbox"
                  name="btnvenda"
                  id="btnvenda"
                  checked={btnvendida}
                  onChange={(e) => setbtnvendida(e.target.checked)}
                />
              </label>
              <div
                className="dadosvenda gap-2"
                id="dadosvenda"
                style={{
                  display: btnvendida ? "block" : "none",
                  opacity: btnvendida ? "1" : "0.5",
                  pointerEvents: btnvendida ? "auto" : "none",
                }}
              >
                <input
                  className="m-2 rounded-2xl border p-2 text-center"
                  type="text"
                  name="vendida"
                  id="vendida"
                  value={vendida}
                  onChange={(e) => setvendida(e.target.value.toUpperCase())}
                  placeholder="vendida á"
                />
                <input
                  className="rounded-2xl border p-2 text-center"
                  type="text"
                  name="refvendida"
                  id="refvendida"
                  value={refvendida}
                  onInput={(e) => setrefvendida(e.target.value.toUpperCase())}
                  placeholder="referencia de venda"
                />
                <div>
                  <input
                    className="m-2 rounded-2xl border p-2 text-center"
                    type="date"
                    name="datavenda"
                    value={dtvend}
                    onInput={(e) => setdtvend(e.target.value)}
                    id="datavenda"
                    title="dtvend"
                  />
                  <input
                    className="rounded-2xl border p-2 text-center"
                    type="number"
                    name="precovendida"
                    id="valorvenda"
                    min="0"
                    size="6"
                    value={vlvend}
                    onInput={(e) => {
                      setvlvend(e.target.value);
                    }}
                    placeholder="valor vendida"
                    step="any"
                    title="preco vendida"
                  />
                </div>
              </div>
            </div>
            <label
              htmlFor="jogoderoda"
              className="acessorio flex aspect-auto items-center justify-center gap-2 rounded-2xl border bg-orange-200 hover:cursor-pointer hover:bg-orange-300"
            >
              <input
                className="flex aspect-auto items-center justify-center gap-2 rounded-2xl border bg-orange-200 hover:cursor-pointer hover:bg-orange-300"
                type="checkbox"
                name="jogoderoda"
                id="jogoderoda"
                title="jogoderoda"
                value={jogoderoda}
                checked={jogoderoda}
                onChange={(e) => setjogoderoda(e.target.checked)}
              />
              <label htmlFor="jogoderoda">Tem Jogo de Roda</label>
            </label>
            <div className="flex h-20 w-full gap-2">
              <label
                htmlFor="multa"
                className="acessorio flex aspect-auto w-full items-center justify-center gap-2 rounded-2xl border bg-orange-200 hover:cursor-pointer hover:bg-orange-300"
              >
                <input
                  className="flex aspect-auto items-center justify-center gap-2 rounded-2xl border bg-orange-200 hover:cursor-pointer hover:bg-orange-300"
                  type="checkbox"
                  name="multa"
                  id="multa"
                  title="multa"
                  value={multa}
                  checked={multa}
                  onChange={(e) => setMulta(e.target.checked)}
                />
                <label htmlFor="multas">Tem multa</label>
              </label>
              <label
                htmlFor="documento"
                className="acessorio flex aspect-auto w-full items-center justify-center gap-2 rounded-2xl border bg-orange-200 hover:cursor-pointer hover:bg-orange-300"
              >
                <input
                  className="flex aspect-auto items-center justify-center gap-2 rounded-2xl border bg-orange-200 hover:cursor-pointer hover:bg-orange-300"
                  type="checkbox"
                  name="documento"
                  id="documento"
                  title="documento"
                  value={documento}
                  checked={documento}
                  onChange={(e) => setDocumento(e.target.checked)}
                />
                <label htmlFor="documento">Tem documento e recibo</label>
              </label>{" "}
            </div>

            <div className="descricao">
              <input
                className="h-40 w-full min-w-auto rounded-2xl border bg-orange-200 text-center hover:bg-orange-300"
                type="text"
                name="descricao"
                id="descricao"
                value={descricao}
                onInput={(e) => {
                  setDescricao(e.target.value.toUpperCase());
                }}
                placeholder="descricao"
              />
            </div>
            <div>
              <Photos
                photo={photo}
                setPhoto={setPhoto}
                photolink={photolink}
                setPhotolink={setPhotolink}
              />
            </div>
          </div>
          <div className="butoes" id="butoes">
            <button
              className="btncadastrar w-full min-w-64 rounded-2xl border bg-orange-300 text-center shadow-md shadow-orange-400 transition hover:cursor-pointer hover:bg-orange-500"
              id="btncadastrar"
            >
              Cadastrar
            </button>
          </div>
        </div>

        <h1 className="teste" id="teste"></h1>
      </div>
    </form>
  );
};

export default newmoto;
