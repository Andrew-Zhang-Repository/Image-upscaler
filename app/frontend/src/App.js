import './App.css';
import React, { useState } from "react";
function App() {
  const [file, setFile] = useState(null);
  const [model, setModel] = useState("RealESRGAN_x4plus");
  const [previewUrl, setPreviewUrl] = useState(null);
  const [resultUrl, setResultUrl] = useState(null);



  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile)
    if (selectedFile) {
    const preview = URL.createObjectURL(selectedFile);
    setPreviewUrl(preview);
  }
  };

  const handleDownload = () => {
    if (!resultUrl) return;
    const link = document.createElement("a");
    link.href = resultUrl;
    link.download = "upscaled_image.png"; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sendData = async () => {

    if (!file){
      alert("invalid upload")
      return;

    };


    const formData = new FormData();
    formData.append("file",file)
    formData.append("model",model)
    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
      
    });

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    setResultUrl(url);


  };

  return (
    <div className="App">
      <header className="App-header">
      
        <p>
          IMAGE UPSCALER USING Real-ESRGAN PACKAGE<br />
          PLEASE USE IMAGES OF FACES ONLY OR ELSE MODELS
          CRASH
        </p>

        <a href="https://github.com/xinntao/Real-ESRGAN">
          GITHUB PACKAGE THAT IS USED IN THIS APP
        </a>

        <p> Recommended to have a GPU or else CPU option will take forever </p>

      </header>

      <div className="App">
        <div className = "upload-box">
          <input id="fileInput" type="file" accept="image/*" hidden onChange={handleFileChange}/>
          <label htmlFor="fileInput" className="upload-label">
            Drop your image here or click to upload
          </label>
        </div>

        <div className = "model-select"> 
          <label htmlFor = "model" className = "model-pick">Choose a model:  </label>
          <select id ="model" name = "model" onChange={(e) => setModel(e.target.value)}>
            <option value="RealESRGAN_x4plus">General (Recommended)</option>
            <option value="realesr-general-x4v3">Small Images</option>
            <option value="RealESRGAN_x4plus_anime_6B">Anime</option>
          </select>
        </div>

        <div className = "gpu-or-cpu">
          <label htmlFor = "pick" className = "choose">GPU or CPU?  </label>
          <select id = "pick" name = "pick">
            <option value="">GPU</option>
            <option value="--fp32">CPU</option>
          </select>
        </div>

        <div>
          <button className="upscale-btn" onClick={sendData}>Upscale</button>
        </div>

        <div className = "container">

          <div className = "preview-box">
            
            <p className = "preview-writing">
              Your image preview:
            </p>

            {previewUrl ? (
            <img
              src={previewUrl}
              alt="Preview"
              style={{
                width: "300px",       
                height: "300px",
                objectFit: "contain", 
                borderRadius: "6px",
              }}
            />
          ) : (
            <p style={{ color: "#131313ff" }}>No image selected</p>
          )}
          </div>

          <div className = "example-box">
            <p className = "example-writing">
              Example before and after:
            </p>
            <img src="/Images/result.png" alt="results" width="300" height="300" />
          </div>

          

          <div className = "result-box">
            <p className = "result-writing">
              Your output image:
            </p>
            {resultUrl ?(
            <img
              src={resultUrl}
              alt="output"
              style={{
                width: "300px",       
                height: "300px",
                objectFit: "contain", 
                borderRadius: "6px",
              }}
            />
            ) : (<p style={{ color: "#131313ff" }}>No results</p>)}
          </div>

        </div>
      </div>

    


      <div className="download-box">
        {resultUrl ? (
          <>
            <p>File ready!</p>
            <button onClick={handleDownload}>Download</button>
          </>
        ) : (
          <p className = "download" >Click this box to download result image</p>
        )}
      </div>

    </div>

  
  );
}

export default App;
