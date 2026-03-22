import os
from huggingface_hub import HfApi, create_repo, upload_file, upload_folder

TOKEN = os.environ.get("HF_TOKEN", "")  # Set HF_TOKEN as environment variable
REPO_ID = "viraj-421/ai-resume-architect"

api = HfApi(token=TOKEN)

# Project root is c:\Users\nikhi\OneDrive\Desktop\calling\ai-resume-architect\
project_root = os.path.abspath(os.path.join(os.getcwd(), ".."))

def deploy():
    # 1. Upload root files
    root_files = ["Dockerfile", "README.md", "docker-compose.yml"]
    for f in root_files:
        p = os.path.join(project_root, f)
        if os.path.exists(p):
            print(f"Uploading {f}...")
            api.upload_file(path_or_fileobj=p, path_in_repo=f, repo_id=REPO_ID, repo_type="space")

    # 2. Upload Backend
    print("Uploading backend folder...")
    api.upload_folder(
        folder_path=os.path.join(project_root, "backend"),
        path_in_repo="backend",
        repo_id=REPO_ID,
        repo_type="space",
        ignore_patterns=["__pycache__", "output/*", "deploy_hf.py"]
    )

    # 3. Upload Frontend
    print("Uploading frontend folder (excluding node_modules)...")
    api.upload_folder(
        folder_path=os.path.join(project_root, "frontend"),
        path_in_repo="frontend",
        repo_id=REPO_ID,
        repo_type="space",
        ignore_patterns=["node_modules", "node_modules/**", "dist"]
    )

    print("Deployment Finalized!")

if __name__ == "__main__":
    deploy()
