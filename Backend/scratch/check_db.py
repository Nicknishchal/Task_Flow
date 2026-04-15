import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from config import settings
from models import User
from models import Task

async def db_check():
    client = AsyncIOMotorClient(settings.MONGODB_URI)
    await init_beanie(
        database=client[settings.MONGODB_DB],
        document_models=[User, Task]
    )
    
    users = await User.find_all().to_list()
    print(f"Total Users: {len(users)}")
    for u in users:
        print(f" - {u.email} (Superuser: {u.is_superuser})")
        
    tasks = await Task.find_all(fetch_links=True).to_list()
    print(f"\nTotal Tasks: {len(tasks)}")
    for t in tasks:
        owner_email = t.owner.email if hasattr(t.owner, 'email') else 'Unknown'
        print(f" - {t.title} [Owner: {owner_email}]")
        
    client.close()

if __name__ == "__main__":
    asyncio.run(db_check())
