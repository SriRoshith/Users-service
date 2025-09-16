curl --location 'http://localhost:3001/users' \
--header 'Content-Type: application/json' \
--data-raw '{
    "name": "Alice",
    "email": "alice@example.com"
  }'