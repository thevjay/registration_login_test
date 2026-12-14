# Clone the Git repo `${https://github.com/thevjay/registration_login_test}`

# Start Redis using Docker:
`
docker run -d --name rest-redis -p 6379:6379 redis:7
`
`
docker ps
`
`
docker exec -it employee-redis redis-cli ping
`



# cd registration_login_test

# Install the dependencies using this command `npm i`

# Create an Database in 
`
CREATE DATABASE auth_service
`
# API's

`
curl --location 'http://localhost:5000/api/users/register' \
--header 'Content-Type: application/json' \
--data-raw '{
    "firstName": "Vijay",
    "lastName": "J",
    "email": "abc@test.com",
    "password": "123456"
}'

`
curl --location 'http://localhost:5000/api/users/login' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "abc@test.com",
    "password": "123456"
}'

`

# Protected Route:
`
curl --location 'http://localhost:5000/api/users/me' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFiY0B0ZXN0LmNvbSIsImlhdCI6MTc5NzI0NzI5OCwiZXhwIjoxNzk3MjUwODk4fQ.BY5Mxf8Z7JuuXRORq0r1dvBQTXtmyi_qEjTHGrBbOdY'
`

