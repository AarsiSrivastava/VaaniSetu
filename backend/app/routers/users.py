
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user_id, require_roles
from app.models.user import User, UserRole
from app.schemas.user import UserResponse, UserStatusUpdate


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


# Get current user's profile
@router.get("/me", response_model=UserResponse)
def get_my_profile(
    user_id: int = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return user


# Student-only test route
@router.get("/student-area")
def student_area(
    current_user: User = Depends(require_roles(UserRole.student))
):
    return {
        "message": "Welcome to the student area",
        "user_id": current_user.id,
        "name": current_user.name,
        "role": current_user.role.value
    }


# Teacher-only test route
@router.get("/teacher-area")
def teacher_area(
    current_user: User = Depends(require_roles(UserRole.teacher))
):
    return {
        "message": "Welcome to the teacher area",
        "user_id": current_user.id,
        "name": current_user.name,
        "role": current_user.role.value
    }


# Admin dashboard statistics
@router.get("/admin/overview")
def admin_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.admin))
):
    return {
        "total_users": db.query(User).count(),
        "total_students": db.query(User).filter(
            User.role == UserRole.student
        ).count(),
        "total_teachers": db.query(User).filter(
            User.role == UserRole.teacher
        ).count(),
        "total_admins": db.query(User).filter(
            User.role == UserRole.admin
        ).count(),
        "active_users": db.query(User).filter(
            User.is_active.is_(True)
        ).count()
    }


# View all users or filter by role
@router.get("/admin/users", response_model=list[UserResponse])
def get_all_users(
    role: UserRole | None = Query(default=None),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.admin))
):
    query = db.query(User)

    if role:
        query = query.filter(User.role == role)

    return query.order_by(User.created_at.desc()).all()


# Activate or deactivate a user
@router.patch(
    "/admin/users/{user_id}/status",
    response_model=UserResponse
)
def update_user_status(
    user_id: int,
    data: UserStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.admin))
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.id == current_user.id and not data.is_active:
        raise HTTPException(
            status_code=400,
            detail="You cannot deactivate your own account"
        )

    if (
        user.role == UserRole.admin
        and user.is_active
        and not data.is_active
    ):
        active_admins = db.query(User).filter(
            User.role == UserRole.admin,
            User.is_active.is_(True)
        ).count()

        if active_admins <= 1:
            raise HTTPException(
                status_code=400,
                detail="Cannot deactivate the last active admin"
            )

    user.is_active = data.is_active

    db.commit()
    db.refresh(user)

    return user
