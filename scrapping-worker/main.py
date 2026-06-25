
import json
import pika
from modules.messaging import *

connection = create_connection()
channel = connection.channel()
channel.queue_declare(queue="scraping_queue")


channel.basic_consume(
    queue="scraping_queue",
    on_message_callback=on_message,
    auto_ack=False
)

print("Worker iniciado...")
channel.start_consuming()