from fastapi import APIRouter
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Listing

router = APIRouter(prefix="/listings", tags=["Listings"])

@router.post("/")
def create_listing(title: str, description: str, price: float, type: str, location: str):
    db: Session = SessionLocal()

    new_listing = Listing(
        title=title,
        description=description,
        price=price,
        type=type,
        location=location
    )

    db.add(new_listing)
    db.commit()
    db.refresh(new_listing)

    return new_listing


@router.get("/")
def get_listings():
    db: Session = SessionLocal()
    listings = db.query(Listing).all()
    return listings

from app.auth import get_current_user
from app.models import User
from fastapi import Depends

@router.post("/")
def create_listing(
    title: str,
    description: str,
    price: float,
    type: str,
    location: str,
    current_user: User = Depends(get_current_user)
):
    db: Session = SessionLocal()

    new_listing = Listing(
        title=title,
        description=description,
        price=price,
        type=type,
        location=location,
        owner_id=current_user.id
    )

    db.add(new_listing)
    db.commit()
    db.refresh(new_listing)

    return new_listing