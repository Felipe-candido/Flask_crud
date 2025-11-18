from dotenv import load_dotenv
load_dotenv()
import os

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY") or 'default'
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL") or 'sqlite:///escola.db'