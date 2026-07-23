from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from googletrans import Translator

app = FastAPI()

translator = Translator()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TranslationRequest(BaseModel):
    text: str
    source: str
    target: str

@app.post("/translate")
async def translate_text(data: TranslationRequest):

    translated = translator.translate(
        data.text,
        src=data.source,
        dest=data.target
    )

    return {
        "translated_text": translated.text
    }

@app.get("/")
def home():
    return {"message": "Language Translator API Running"}