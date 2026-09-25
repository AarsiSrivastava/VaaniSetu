from fastapi import APIRouter, Depends

from app.core.security import require_roles
from app.models.user import User, UserRole


router = APIRouter(
    prefix="/student",
    tags=["Student"]
)


@router.get("/dashboard")
def student_dashboard(
    current_user: User = Depends(
        require_roles(UserRole.student)
    )
):
    return {
        "message": "Welcome to your VaaniSetu student dashboard",
        "student": {
            "id": current_user.id,
            "name": current_user.name,
            "email": current_user.email,
            "role": current_user.role.value
        },
        "features": [
            "Study Materials",
            "Quiz Generation",
            "Timetable",
            "Attendance",
            "Assignments",
            "Study Planner"
        ]
    }
