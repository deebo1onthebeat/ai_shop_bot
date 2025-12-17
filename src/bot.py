# src/bot.py
import asyncio
import sys
from aiogram import Bot, Dispatcher, types, F
from aiogram.filters import Command
from aiogram.types import WebAppInfo
from src.config import settings

# Фикс кодировки
sys.stdout.reconfigure(encoding='utf-8')

bot = Bot(token=settings.BOT_TOKEN)
dp = Dispatcher()

@dp.message(Command("start"))
async def cmd_start(message: types.Message):
    # Формируем полный URL к файлу index.html
    # В .env у тебя "https://xxxx.ngrok.app", мы добавляем путь
    full_url = settings.WEB_APP_URL
    
    kb = types.InlineKeyboardMarkup(inline_keyboard=[
        [types.InlineKeyboardButton(text="✨ Открыть Магазин", web_app=WebAppInfo(url=full_url))]
    ])
    await message.answer(f"Привет! Наш магазин работает на базе Gemini 2.5 🚀", reply_markup=kb)

async def main():
    print("🤖 Бот запущен...")
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())