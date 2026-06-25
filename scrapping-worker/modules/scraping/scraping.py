import requests
from bs4 import BeautifulSoup

def get_content(url : str) -> str:
    try:
        response = requests.get(url)
        response.raise_for_status()
        return response.text
    except requests.RequestException as e:
        print(f"Error fetching content from {url}: {e}")
        return ""

def find_price(url:str, _id : str ,_class : str ,position : int):
    content = get_content(url)
    soup = BeautifulSoup(content, 'html.parser')
    if _id:
        element = soup.find(id=_id)
    elif _class:
        elements = soup.find_all(class_=_class)
        element = elements[position] if position < len(elements) else None
    else:
        print("Either id or class must be provided")
        return None

    return element.get_text() if element else None