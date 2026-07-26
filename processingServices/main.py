from fastapi import FastAPI
import uvicorn

from routes.documentRoutes import router as document_router

app=FastAPI()
app.include_router(document_router)
@app.get('/')
def runwelcome():
    print("welcome to the world of pyt")
    return {'message':"hello duniya  jii"}
if(__name__=='__main__'):
    uvicorn.run(
        app,
        host='0.0.0.0',
        port=8000
    )