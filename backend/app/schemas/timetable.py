
from datetime import time, datetime

from pydantic import BaseModel, ConfigDict, Field, model_validator


class TimetableCreate(BaseModel):

    subject_name: str = Field(min_length=2, max_length=150)

    subject_code: str = Field(min_length=1, max_length=50)

    faculty_name: str = Field(min_length=2, max_length=150)

    classroom: str = Field(min_length=1, max_length=50)

    day_of_week: str

    start_time: time

    end_time: time

    semester: int = Field(ge=1, le=8)

    section: str = Field(min_length=1, max_length=20)

    @model_validator(mode="after")
    def validate_timing(self):
        if self.end_time <= self.start_time:
            raise ValueError("End time must be after start time")

        if self.day_of_week not in [
            "Monday", "Tuesday", "Wednesday",
            "Thursday", "Friday", "Saturday"
        ]:
            raise ValueError("Invalid day of the week")

        return self


class TimetableUpdate(TimetableCreate):
    pass


class TimetableResponse(BaseModel):

    id: int
    subject_name: str
    subject_code: str
    faculty_name: str
    classroom: str
    day_of_week: str
    start_time: time
    end_time: time
    semester: int
    section: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

