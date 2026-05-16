from locust import HttpUser, task, between

class PokemonUser(HttpUser):
    host = "http://node-api:4444"
    wait_time = between(0.1, 0.5)

    @task
    def list_pokemon(self):
        self.client.get("/pokemon?page=1&limit=20")
