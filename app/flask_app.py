import sys
import os
import subprocess
from pathlib import Path
import time


REAL_ESRGAN_DIR = os.path.abspath("../Real-ESRGAN")
sys.path.append(os.path.abspath(REAL_ESRGAN_DIR))

from flask import Flask, render_template, request, send_file,jsonify
from werkzeug.utils import secure_filename
from inference_realesrgan import main as run_upscaler
from flask_cors import CORS


Uploads = "Uploads"
Output = "Output"
os.makedirs(Uploads,exist_ok=True)
os.makedirs(Output,exist_ok=True)


app = Flask(__name__)
CORS(app) 


    

@app.route('/upload', methods = ['POST'])
def upload():

   
    start_time = time.time()
    file = request.files["file"]
    default_model = "RealESRGAN_x4plus"
    model_choice = request.form.get("model",default_model)
    render_choice = request.form.get("pick")
    filename = secure_filename(file.filename)
    input_path = os.path.join(Uploads, filename)
    file.save(input_path)


    cmd = [
        "python", os.path.join(REAL_ESRGAN_DIR, "inference_realesrgan.py"),
        "-n",  model_choice,
        "-i", input_path,
        "--face_enhance",
        "-o", Output
    ]

    if render_choice == "--fp32":
        cmd.append("--fp32")
    
    subprocess.run(cmd)
    

    ext = Path(filename).suffix 
    output_filename = f"{Path(filename).stem}_out{ext}"
    output_path = os.path.join(Output, output_filename)

    total_time = time.time() - start_time

  
    print(total_time)

    return send_file(output_path, output_filename)
    

if __name__ == "__main__":
    app.run(debug=True)










