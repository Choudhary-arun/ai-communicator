from fastapi import FastAPI

app = FastAPI(
    title="AI Communicator API",
    version="0.1.0",
    description="Backend API for the AI Communicator project."
)


@app.get("/")
def root():
    return {
        "status": "running",
        "message": "Welcome to AI Communicator 🚀"
    }