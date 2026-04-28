from sqlalchemy.orm import Session
from app import models
from app.schemas import ListingCreate

def create_listing(db: Session, listing: ListingCreate, owner_id: int):
    db_listing = models.Listing(**listing.model_dump(), owner_id=owner_id)
    db.add(db_listing)
    db.commit()
    db.refresh(db_listing)
    return db_listing

def get_listings(db: Session):
    return db.query(models.Listing).all()

def get_user_listings(db: Session, owner_id: int):
    return db.query(models.Listing).filter(models.Listing.owner_id == owner_id).all()
