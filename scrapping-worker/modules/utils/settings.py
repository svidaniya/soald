import os
import dotenv
dotenv.load_dotenv()
BROKER_URL = os.getenv("BROKER_URL", "localhost")
BROKER_USER = os.getenv("BROKER_USER", "")
BROKER_PASSWORD = os.getenv("BROKER_PASSWORD", "")