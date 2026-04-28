from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Booking, Listing, User
from app.routes.auth import get_current_user
from app.schemas import BookingCreate, Booking as BookingSchema
from datetime import datetime

router = APIRouter(prefix="/bookings", tags=["Bookings"])


@router.post("/", response_model=BookingSchema)
def create_booking(
    booking: BookingCreate,
    current_user: User = Depends(get_current_user)
):
    db: Session = SessionLocal()

    listing = db.query(Listing).filter(Listing.id == booking.listing_id).first()

    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")

    if not listing.is_available:
        raise HTTPException(status_code=400, detail="Not available")

    start = datetime.fromisoformat(booking.start_date)
    end = datetime.fromisoformat(booking.end_date)

    days = (end - start).days

    if days <= 0:
        raise HTTPException(status_code=400, detail="Invalid dates")

    price = days * (listing.rental_price_daily or 0)

    booking_db = Booking(
        listing_id=booking.listing_id,
        user_id=current_user.id,
        start_date=booking.start_date,
        end_date=booking.end_date,
        total_price=price
    )

    listing.is_available = False

    db.add(booking_db)
    db.add(listing)
    db.commit()
    db.refresh(booking_db)

    return booking_db
