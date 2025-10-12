import os
import subprocess
import sys
import shutil

def run(cmd, cwd=None):
    """Run a shell command safely."""
    print(f"➡️  Running: {cmd}")
    subprocess.check_call(cmd, shell=True, cwd=cwd)

def main():
    repo_url = "https://github.com/xinntao/Real-ESRGAN.git"
    folder_name = "Real-ESRGAN"

    
    if os.path.exists(folder_name):
        shutil.rmtree(folder_name)
 
    run(f"git clone {repo_url} {folder_name}")

    print("\nInstallation complete!")
    
if __name__ == "__main__":
    main()
