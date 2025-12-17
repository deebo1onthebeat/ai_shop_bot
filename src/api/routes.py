from fastapi import APIRouter
from src.api.schemas import ChatRequest, ChatResponse
from src.services.ai_service import ai_service

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    answer = await ai_service.get_response(request.message)
    return ChatResponse(response=answer)