from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user_id, require_roles
from app.models.user import User, UserRole
from app.schemas.user import UserResponse


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get("/me", response_model=UserResponse)
def get_my_profile(
    user_id: int = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return user


@router.get("/student-area")
def student_area(
    current_user: User = Depends(
        require_roles(UserRole.student)
    )
):
    return {
        "message": "Welcome to the student area",
        "user_id": current_user.id,
        "name": current_user.name,
        "role": current_user.role.value
    }
@router.get("/teacher-area")
def teacher_area(
    current_user: User = Depends(
        require_roles(UserRole.teacher)
    )
):
    return {
        "message": "Welcome to the teacher area",
        "user_id": current_user.id,
        "name": current_user.name,
        "role": current_user.role.value
    }