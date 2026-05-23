import asyncio

from app.core.database import engine
from app.core.database import Base

from app.database.models import Target
from app.database.models import Endpoint
from app.database.models import Finding


async def init():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


asyncio.run(init())