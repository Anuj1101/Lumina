from services.fileService import download_file, delete_path
from services.pdfExtractor import extract_text


def process_document(fileurl: str, documentId: str):
    filepath = None

    try:
        filepath = download_file(fileurl)

        pages = extract_text(filepath)

        return {
            "success": True,
            "documentId": documentId,
            "pageCount": len(pages),
            "pages": pages,
        }

    except Exception as err:

        return {
            "success": False,
            "message": str(err),
        }

    finally:
        if filepath:
            delete_path(filepath)