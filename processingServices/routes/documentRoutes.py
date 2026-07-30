from fastapi import APIRouter
from pydantic import BaseModel
from services.document_service import process_document
router=APIRouter()
class processDocumentRequest(BaseModel):
    documentId:str
    fileUrl:str

@router.post('/process')
def process_doucment_route(data:processDocumentRequest):
    process_document(
        data.fileUrl,data.documentId
    )

    return {"message":"document received for processing",
            "success":True
            }