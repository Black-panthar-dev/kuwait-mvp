from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import models
from app.database import SessionLocal
from app.schemas import ListingCreate, Listing
from app.services.listing_service import create_listing, get_listings, get_user_listings
from app.routes.auth import get_current_user

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", response_model=Listing)
def create_listing_endpoint(listing: ListingCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return create_listing(db, listing, current_user.id)

@router.get("/", response_model=List[Listing])
def get_listings_endpoint(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return get_listings(db)

@router.get("/my", response_model=List[Listing])
def my_listings(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return get_user_listings(db, current_user.id)
