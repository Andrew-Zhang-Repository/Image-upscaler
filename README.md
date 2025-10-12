
### How to install
Start by running install_backend.py which clones the ESRGAN folder
into Real-ESRGAN. Then within that folder run setup.py after installing all
dependencies in the requirements.txt file in the root directory(HEAVILY RECOMMEND TO USE CONDA ENVIRONMENT FOR THIS). This is because there is a lot of conflicting versions of pytorch and numpy in the cloned folder. Once properly installed you can run a command like this 

```bash
python inference_realesrgan.py -n RealESRGAN_x4plus --face_enhance -i YOUR_PHOTO.jpg
```
OR run the webapp as the inference file handles installation of weights from various git links

### How to run
in app run "python flask_app.py" and in a new terminal in the app/frontend directory run "npm start" and start running inference on images.

### webpage on an example output :![alt text](image.png)