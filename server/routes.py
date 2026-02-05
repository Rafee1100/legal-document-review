import os
from fastapi import APIRouter, UploadFile, File, HTTPException
from converter import convert_file_to_markdown, save_temp_file, cleanup_temp_file


router = APIRouter()


@router.post("/convert")
async def convert_document(file: UploadFile = File(...)):
    try:
        suffix = os.path.splitext(file.filename)[1]
        if not suffix:
            suffix = ""
        
        tmp_path = save_temp_file(file.file, suffix)
        
        try:
            markdown_content = convert_file_to_markdown(tmp_path)
            return {"markdown": markdown_content}
        finally:
            cleanup_temp_file(tmp_path)
                
    except Exception as e:
        print(f"Error converting file: {e}")
        raise HTTPException(status_code=500, detail=str(e))
