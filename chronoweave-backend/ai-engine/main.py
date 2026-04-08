from fastapi import FastAPI
from scheduler import generate_schedule

app = FastAPI()

@app.get("/")
def root():
    return {"msg": "AI Engine Running 🚀"}

@app.post("/generate")
def generate(data: dict):
    result = generate_schedule(data)
    return result