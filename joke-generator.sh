#!/bin/bash

echo "Fetching a random joke..."
curl -s https://icanhazdadjoke.com/?format=json | jq -r '.joke'