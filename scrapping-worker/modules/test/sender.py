import json
import pika
from modules.messaging.connection import create_connection, disconnect
connection = create_connection()

channel = connection.channel()

channel.queue_declare(queue="scraping_queue")

novo_usuario = {
    "url": "https://a.co/d/0ghO12H4",
    "id": "apex-pricetopay-accessibility-label"
}

channel.basic_publish(
    exchange="",
    routing_key="scraping_queue",
    body=json.dumps(novo_usuario)
)

print("Solicitação de email enviada")

connection.close()