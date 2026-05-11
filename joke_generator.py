import requests

def get_random_joke():
    try:
        response = requests.get('https://icanhazdadjoke.com/?format=json')
        response.raise_for_status()
        joke = response.json()
        print(joke['joke'])
    except requests.exceptions.RequestException as e:
        print(f"Error fetching joke: {e}")

if __name__ == "__main__":
    get_random_joke()