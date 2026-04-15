from contextlib import asynccontextmanager
from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie

from routes.api import api_router
from config import settings
from models import User, Task
from middleware import security

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize Beanie
    client = AsyncIOMotorClient(settings.MONGODB_URI)
    await init_beanie(
        database=client[settings.MONGODB_DB],
        document_models=[User, Task]
    )
    
    # Synchronize superuser credentials from .env
    # First, try finding the admin by the email in .env
    user = await User.find_one(User.email == settings.FIRST_SUPERUSER_EMAIL)
    
    # If not found by email, find the first available superuser to update
    if not user:
        user = await User.find_one(User.is_superuser == True)
        
    if not user:
        # Create new superuser if none exists at all
        user_obj = User(
            email=settings.FIRST_SUPERUSER_EMAIL,
            hashed_password=security.get_password_hash(settings.FIRST_SUPERUSER_PASSWORD),
            full_name="System Admin",
            is_superuser=True,
        )
        await user_obj.insert()
        print(f"Initial superuser created: {settings.FIRST_SUPERUSER_EMAIL}")
    else:
        # Update existing superuser to match current .env credentials
        original_email = user.email
        user.email = settings.FIRST_SUPERUSER_EMAIL
        user.hashed_password = security.get_password_hash(settings.FIRST_SUPERUSER_PASSWORD)
        await user.save()
        if original_email != settings.FIRST_SUPERUSER_EMAIL:
            print(f"Superuser ID updated: {original_email} -> {settings.FIRST_SUPERUSER_EMAIL}")
        else:
            print(f"Superuser credentials verified for {settings.FIRST_SUPERUSER_EMAIL}")
        
    yield
    # Clean up if needed
    client.close()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan
)

# Set all CORS enabled origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
def root():
    return {"message": "Welcome to the FastAPI MongoDB Backend API. Visit /docs for documentation."}
