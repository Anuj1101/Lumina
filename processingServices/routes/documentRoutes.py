from fastapi import APIRouter
from pydantic import BaseModel
router=APIRouter()
class processDocumentRequest(BaseModel):
    documentId:str
    fileUrl:str

@router.post('/process')
def processDoucment(data:processDocumentRequest):
    print(data.documentId)
    print(data.fileUrl)

    return {"message":"document received for processing",
            "success":True
            }