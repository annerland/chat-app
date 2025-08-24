from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse, JSONResponse
from app.domain.use_cases import GenerateReply
from app.infrastructure.hf_client import HuggingFaceLLMClient
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import os

app = FastAPI()

@app.on_event("startup")
async def startup_event():
    hf_token = os.getenv("HF_TOKEN")
    if hf_token:
        print(f"HF Token found: {hf_token[:8]}...{hf_token[-4:] if len(hf_token) > 12 else '***'}")
    
    print("API startup complete!")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_ID = "Qwen/Qwen2.5-1.5B-Instruct"

use_case = GenerateReply(HuggingFaceLLMClient(MODEL_ID))

class ChatRequest(BaseModel):
    messages: List[Dict[str, str]]
    stream: bool = False

@app.post("/chat")
def chat(request: ChatRequest):
    try:
        messages = request.messages
        stream = request.stream
        result = use_case(messages, stream=stream)
        
        if stream:
            return StreamingResponse(
                (tok for tok in result), 
                media_type="text/event-stream"
            )
        
        return {"reply": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
