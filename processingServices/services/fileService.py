import os
import uuid
import requests

TEMP_DIR='temp'

def download_file(file_url:str):
    os.makedirs(TEMP_DIR,exist_ok=True)
    filename=f"{uuid.uuid4()}.pdf"
    filepath=os.path.join(TEMP_DIR,filename)

    response=requests.get(
        file_url,
        timeout=30
    )
    response.raise_for_status()

    with open(filepath,'wb')as file:
        file.write(response.content)
    return filepath
def delete_path(file_path:str):
    if os.path.exists(file_path):
        os.remove(file_path)