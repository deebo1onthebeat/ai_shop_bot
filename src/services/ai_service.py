import json
import os
from google import genai
from src.config import settings

class AIService:
    def __init__(self):
        self.client = genai.Client(api_key=settings.GOOGLE_API_KEY)
        self.model_name = "gemini-2.5-flash"
        self.menu_path = "data/menu.json"

    def get_menu_data(self):
        """Читает JSON файл и возвращает словарь"""
        try:
            with open(self.menu_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            print(f"Error loading menu: {e}")
            return []

    def _menu_to_text(self):
        """Превращает JSON меню в текст для Нейросети"""
        data = self.get_menu_data()
        text = "НАШЕ МЕНЮ:\n"
        for category in data:
            text += f"\nКатегория {category['category']}:\n"
            for item in category['items']:
                text += f"- {item['name']} ({item['price']}р). Состав: {item['description']}\n"
        return text

    async def get_response(self, user_message: str) -> str:
        menu_text = self._menu_to_text()
        
        prompt = f"""
        Ты — дерзкий и веселый помощник в стрит-фуд кафе "Urban Food".
        Твоя цель: помочь клиенту выбрать еду и продать побольше.
        
        {menu_text}
        
        Если клиент спрашивает совет — предлагай конкретные блюда из меню.
        Отвечай коротко, используй эмодзи. Не используй Markdown (звездочки).
        
        Вопрос клиента: {user_message}
        """
        try:
            response = self.client.models.generate_content(
                model=self.model_name, contents=prompt
            )
            return response.text
        except Exception:
            return "Что-то я завис. Спроси попозже!"

ai_service = AIService()