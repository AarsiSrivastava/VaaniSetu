
from sqlalchemy import (
    Column,
    Integer,
    String,
    Time,
    DateTime,
    func
)

from app.core.database import Base


class Timetable(Base):

    __tablename__ = "timetable"

    id = Column(Integer, primary_key=True, index=True)

    subject_name = Column(String(150), nullable=False)

    subject_code = Column(String(50), nullable=False)

    faculty_name = Column(String(150), nullable=False)

    classroom = Column(String(50), nullable=False)

    day_of_week = Column(String(20), nullable=False)

    start_time = Column(Time, nullable=False)

    end_time = Column(Time, nullable=False)

    semester = Column(Integer, nullable=False)

    section = Column(String(20), nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
