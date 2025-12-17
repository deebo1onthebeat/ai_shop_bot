# src/main.py
import sys
from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates # <-- Новый импорт
from fastapi.middleware.cors import CORSMiddleware
from src.api.routes import router
from src.config import settings # <-- Импортируем настройки

sys.stdout.reconfigure(encoding='utf-8')

app = FastAPI(title="AI Shop Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. Подключаем статику (JS, CSS)
app.mount("/static", StaticFiles(directory="static"), name="static")

# 2. Подключаем шаблоны (HTML)
templates = Jinja2Templates(directory="templates")

# 3. Главный маршрут - отдает HTML с вшитой ссылкой
@app.get("/")
async def get_app(request: Request):
    return templates.TemplateResponse(
        "index.html", 
        {
            "request": request,
            # 👇 Вот тут магия: мы передаем ссылку из .env в HTML
            "api_url": settings.WEB_APP_URL 
        }
    )

app.include_router(router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)