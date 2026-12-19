import { Router } from "express";
import Placesmodel from "./placesmodel.js";
import connectDB from "../../config/db.js";
import { Jwtverify } from "../../utils/jwt.js";
import { __dirname } from "../../server.js";
import { sendToS3, uploadImage, downloadimage } from "./controller.js";
import { fileURLToPath, resolve } from "url";
import { rejects } from "assert";
import placesmodel from "./placesmodel.js";
import fs from "fs";

const router = Router();

router.get("/", async (req, res) => {
  connectDB();
  try {
    const motoDoc = await placesmodel.find();
    res.json(motoDoc);
  } catch (error) {
    console.error("deu erro ao encontrar motos ", error);
  }
});
//nao ta achando as motos pelo id
router.get("/itens", async (req, res) => {
  connectDB();
  try {
    const { _id } = Jwtverify(req);
    try {
      const motoDoc = await placesmodel.find({ owner: _id });
      console.log("deu certo ao procurar motos por id");
      console.log(motoDoc);
      res.json(motoDoc);
    } catch (error) {
      console.error("deu erro ao verificar motos do usuario ", error);
    }
  } catch (error) {
    console.error("deu erro ao verificar usuario ", error);
  }
});

router.get("/:id", async (req, res) => {
  connectDB();
  const { id: _id } = req.params;

  try {
    const motoDoc = await placesmodel.findOne({ _id });
    console.log("deu certo ao procurar motos por id dela");
    console.log(motoDoc);
    res.json(motoDoc);
  } catch (error) {
    console.error("deu erro ao verificar motos por id dela ", error);
  }
});

router.put("/:id", async (req, res) => {
  connectDB();
  const { id: _id } = req.params;
  const {
    modelo,
    cidade,
    placa,
    km,
    cor,
    ano,
    comprador,
    refcomprador,
    dtcomp,
    vlcomp,
    vendida,
    refvendida,
    dtvend,
    vlvend,
    photos,
    jogoderoda,
    indisponivel,
    multa,
    documento,
    descricao,
    vlestimado,
  } = req.body;

  try {
    console.log(_id);
    //const owner = "6a9c59c20b1bd9fbda915b3a";
    const updateMotoDoc = await Placesmodel.findByIdAndUpdate(
      { _id },
      {
        modelo,
        cidade,
        placa,
        km,
        cor,
        ano,
        comprador,
        refcomprador,
        dtcomp,
        vlcomp,
        vendida,
        refvendida,
        dtvend,
        vlvend,
        photos,
        jogoderoda,
        indisponivel,
        multa,
        documento,
        descricao,
        vlestimado,
      },
    );

    res.json(updateMotoDoc);
  } catch (error) {
    console.error(error);
    res.status(500).json("deu erro ao atualizar a moto doc", error);
  }
});

router.post("/", async (req, res) => {
  const {
    modelo,
    cidade,
    placa,
    km,
    cor,
    ano,
    comprador,
    refcomprador,
    dtcomp,
    vlcomp,
    vendida,
    refvendida,
    dtvend,
    vlvend,
    photos,
    jogoderoda,
    indisponivel,
    multa,
    documento,
    descricao,
    vlestimado,
  } = req.body;

  try {
    const { _id } = await Jwtverify(req);
    connectDB();
    console.log(_id);
    //const owner = "6a9c59c20b1bd9fbda915b3a";
    const newplacedoc = await Placesmodel.create({
      owner: _id,
      modelo,
      cidade,
      placa,
      km,
      cor,
      ano,
      comprador,
      refcomprador,
      dtcomp,
      vlcomp,
      vendida,
      refvendida,
      dtvend,
      vlvend,
      photos,
      jogoderoda,
      indisponivel,
      multa,
      documento,
      descricao,
      vlestimado,
    });

    res.json(newplacedoc);
  } catch (error) {
    console.error(error);
    res.status(500).json("deu erro ao criar o placedoc", error);
  }
});

router.post("/imagens/link", async (req, res) => {
  const { link } = req.body;
  const path = `${__dirname}/tmp/`;
  try {
    const { filename, fullpath, mimeType } = await downloadimage(link, path);

    const fileURL = await sendToS3(filename, fullpath, mimeType);

    res.json(fileURL);
  } catch (error) {
    console.error(error);
    res.status(500).json("deu erro ao baixar imagem", error);
  }
});

router.post(
  "/imagens/file",
  uploadImage().array("files", 10),
  async (req, res) => {
    const { files } = req;

    try {
      const fileURLarray = await Promise.all(
        files.map(async ({ filename, path, mimetype }) => {
          const url = await sendToS3(filename, path, mimetype);
          fs.unlink(path, () => {}); // apaga o arquivo temporário da pasta tmp
          return url;
        }),
      );

      res.json(fileURLarray);
    } catch (error) {
      console.error("deu erro ao enviar imagem por arquivo", error);
      res.status(500).json({ erro: error.message });
    }
  },
);

// {
//   fieldname: 'files',
//   originalname: 'image_1.jpg',
//   encoding: '7bit',
//   mimetype: 'image/jpeg',
//   path: 'C:\\dev\\loja\\backend\\tmp\\files-1792240912352.jpg',
//   destination: 'C:\\dev\\loja\\backend/tmp/',
//   filename: 'files-1792240912352.jpg',
//   size: 2136665
// }

export default router;
