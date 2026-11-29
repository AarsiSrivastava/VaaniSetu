
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User, UserRole
from app.models.timetable import Timetable
from app.schemas.timetable import (
    TimetableCreate,
    TimetableUpdate,
    TimetableResponse
)


router = APIRouter(
    prefix="/timetable",
    tags=["Timetable"]
)


def check_schedule_conflict(db: Session, data, exclude_id=None):

    query = db.query(Timetable).filter(
        Timetable.semester == data.semester,
        Timetable.section == data.section,
        Timetable.day_of_week == data.day_of_week,
        Timetable.start_time < data.end_time,
        Timetable.end_time > data.start_time
    )

    if exclude_id is not None:
        query = query.filter(Timetable.id != exclude_id)

    if query.first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Another class already exists during this time"
        )


# Add timetable entry
@router.post(
    "/",
    response_model=TimetableResponse,
    status_code=status.HTTP_201_CREATED
)
def create_timetable(
    data: TimetableCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(UserRole.teacher, UserRole.admin)
    )
):

    check_schedule_conflict(db, data)

    new_entry = Timetable(**data.model_dump())

    db.add(new_entry)
    db.commit()
    db.refresh(new_entry)

    return new_entry


# View timetable by semester and section
@router.get(
    "/",
    response_model=list[TimetableResponse]
)
def get_timetable(
    semester: int = Query(ge=1, le=8),
    section: str = Query(min_length=1, max_length=20),
    day: str | None = Query(default=None),
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(
            UserRole.student,
            UserRole.teacher,
            UserRole.admin
        )
    )
):

    query = db.query(Timetable).filter(
        Timetable.semester == semester,
        Timetable.section == section
    )

    if day:
        query = query.filter(
            Timetable.day_of_week == day
        )

    return query.order_by(
        Timetable.day_of_week,
        Timetable.start_time
    ).all()


# Update timetable entry
@router.put(
    "/{timetable_id}",
    response_model=TimetableResponse
)
def update_timetable(
    timetable_id: int,
    data: TimetableUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(UserRole.teacher, UserRole.admin)
    )
):

    entry = db.query(Timetable).filter(
        Timetable.id == timetable_id
    ).first()

    if not entry:
        raise HTTPException(
            status_code=404,
            detail="Timetable entry not found"
        )

    check_schedule_conflict(db, data, exclude_id=timetable_id)

    for key, value in data.model_dump().items():
        setattr(entry, key, value)

    db.commit()
    db.refresh(entry)

    return entry


# Delete timetable entry (Admin only)
@router.delete("/{timetable_id}")
def delete_timetable(
    timetable_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(UserRole.admin)
    )
):

    entry = db.query(Timetable).filter(
        Timetable.id == timetable_id
    ).first()

    if not entry:
        raise HTTPException(
            status_code=404,
            detail="Timetable entry not found"
        )

    db.delete(entry)
    db.commit()

    return {
        "message": "Timetable entry deleted successfully"
    }

