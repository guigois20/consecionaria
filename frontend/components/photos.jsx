import React from "react";
import axios from "axios";

const photos = ({ photo, setPhoto, photolink, setPhotolink }) => {
  const uploadphotolink = async (e) => {
    e.preventDefault();

    if (photolink) {
      try {
        const { data: filename } = await axios.post("/places/imagens/link", {
          link: photolink,
        });
        setPhoto((prevValue) => [...prevValue, filename]);
        console.log("imagem enviada com sucesso");
      } catch (error) {
        alert("deu erro ao enviar imagem por link", JSON.stringify.error);
      }
    }
  };

  const uploadPhoto = async (e) => {
    e.preventDefault();
    const { files } = e.target;
    const formData = new FormData();
    const filesArray = [...files];

    filesArray.forEach((file) => formData.append("files", file));
    try {
      const { data: urlArray } = await axios.post(
        "/places/imagens/file",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      console.log("resposta upload: 2 ", urlArray);
      (setPhoto((prevValue) => [...prevValue, ...urlArray]),
        console.log(files));
    } catch (error) {
      console.error("erro upload:", error);
      console.log("status:", error.response?.status);
      console.log("resposta:", error.response?.data);
      alert("deu erro ao enviar imagem");
    }
  };

  const favoritePhoto = (fileUrl) => {
    const newPhoto = [fileUrl, ...photo.filter((photo) => photo != fileUrl)];
    setPhoto(newPhoto);
  };
  const deletePhoto = (fileUrl) => {
    const newPhoto = photo.filter((photo) => photo != fileUrl);
    setPhoto(newPhoto);
  };

  return (
    <div>
      <div className="photolink flex gap-2 py-2">
        <input
          className="w-full min-w-auto truncate rounded-2xl border text-center"
          type="url"
          name="photolink"
          id="photolink"
          value={photolink}
          onChange={(e) => {
            setPhotolink(e.target.value);
          }}
          placeholder="enviar foto pelo link"
        />
        <button
          onClick={uploadphotolink}
          className="min-w-32 rounded-2xl border bg-gray-100 text-center transition hover:cursor-pointer hover:bg-gray-500"
        >
          enviar foto
        </button>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {photo.map((photo) => (
          <div>
            <img
              className="grid aspect-square w-full rounded-2xl object-cover"
              src={`${photo}`}
              key={`${photo}`}
              alt="foto da moto"
            />
            <div className="flex gap-1">
              <div
                onClick={() => favoritePhoto(photo)}
                className="star rounded-md bg-gray-200 transition hover:cursor-pointer hover:bg-yellow-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                  />
                </svg>
              </div>
              <div
                onClick={() => deletePhoto(photo)}
                className="trash rounded-md bg-gray-200 transition hover:cursor-pointer hover:bg-red-400"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}

        <label
          htmlFor="file"
          className="flex aspect-square items-center justify-center gap-2 rounded-2xl border bg-orange-200 hover:cursor-pointer hover:bg-orange-300"
        >
          upload
          <input
            type="file"
            id="file"
            multiple
            className="hidden"
            onChange={uploadPhoto}
          />
        </label>
      </div>
    </div>
  );
};

export default photos;
