# src/services/ai_service.py
import os
from google import genai
from src.config import settings

class AIService:
    def __init__(self):
        self.client = genai.Client(api_key=settings.GOOGLE_API_KEY)
        self.model_name = "gemini-2.5-flash"
        # Путь к файлу с данными
        self.info_path = "data/about.txt"

    def _load_business_info(self) -> str:
        """Читает текст из файла about.txt"""
        try:
            if not os.path.exists(self.info_path):
                return "Информация о компании временно недоступна."
            
            # encoding='utf-8' обязателен для русских букв!
            with open(self.info_path, "r", encoding="utf-8") as f:
                return f.read()
        except Exception as e:
            print(f"Ошибка чтения файла: {e}")
            return "Ошибка загрузки данных."

    async def get_response(self, user_message: str) -> str:
        # 1. Загружаем актуальную инфу из файла (каждый раз новую!)
        business_info = self._load_business_info()

        # 2. Формируем промпт
        prompt = f"""
        Роль: Ты умный менеджер продаж.
        
        ВОТ ИНФОРМАЦИЯ О КОМПАНИИ (Используй её для ответов):
        {business_info}
        
        ВОПРОС КЛИЕНТА: {user_message}
        
        Отвечай полезно, кратко и продавай. Если чего-то нет в файле — так и скажи.
        """
        
        try:
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            return response.text
        except Exception as e:
            print(f"AI Error: {e}")
            return "Извините, я задумался. Повторите вопрос."

ai_service = AIService()