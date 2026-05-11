const https = require('https');

function getRandomJoke() {
  https.get('https://icanhazdadjoke.com/?format=json', (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      const joke = JSON.parse(data);
      console.log(joke.joke);
    });
  }).on('error', (err) => {
    console.error('Error fetching joke:', err);
  });
}

getRandomJoke();