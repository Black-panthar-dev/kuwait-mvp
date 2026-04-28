from fastapi import FastAPI
from app.database import engine
from app import models
from app.routes import listings, auth, bookings

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Kuwait Equipment Marketplace API")

app.include_router(listings.router, prefix="/listings")
app.include_router(auth.router, prefix="/auth")
app.include_router(bookings.router, prefix="/bookings")

@app.get("/")
def root():
    return {"message": "API running"}