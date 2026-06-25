import pika 
import json
from modules.scraping import *

def on_message(ch, method, properties, body):
    body = json.loads(body)
    url = body.get("url", None)
    _id = body.get("id", None)
    _class = body.get("class", None)
    position = body.get("position", None)

    print(f"Received message: {body}")
    if url and (_id or (_class and position)):
        result = find_price(url, _id, _class, position)
        print(f"Scraping result: {result}")
    else:
        print("Invalid message format. Missing required fields.")

    ch.basic_ack(
        delivery_tag=method.delivery_tag
    )

def send_message(channel, queue_name, message):
    channel.basic_publish(
        exchange="",
        routing_key=queue_name,
        body=json.dumps(message)
    )