import pika 
from modules.utils.settings import BROKER_USER, BROKER_PASSWORD, BROKER_URL

def create_connection()-> pika.BlockingConnection:
    if not all([BROKER_USER, BROKER_PASSWORD, BROKER_URL]):
        raise ValueError("Missing broker connection settings")
    credentials = pika.PlainCredentials(BROKER_USER, BROKER_PASSWORD)
    parameters = pika.ConnectionParameters(BROKER_URL, credentials=credentials)
    connection = pika.BlockingConnection(parameters)
    if not connection.is_open:
        raise ConnectionError("Failed to establish connection to the message broker")
    return connection

def disconnect(connection: pika.BlockingConnection) -> None:
    if connection and connection.is_open:
        connection.close()