from datetime import datetime

from sqlalchemy import ForeignKey, String, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base


class WorkExperience(Base):

    __tablename__ = "candidate_work_experience"


    id: Mapped[int] = mapped_column(
        primary_key=True
    )


    candidate_profile_id: Mapped[int] = mapped_column(
        ForeignKey("candidate_profiles.id"),
        nullable=False,
    )


    company_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )


    role: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )


    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )


    start_date: Mapped[datetime | None] = mapped_column(
        nullable=True,
    )


    end_date: Mapped[datetime | None] = mapped_column(
        nullable=True,
    )


    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )


    candidate_profile = relationship(
        "CandidateProfile",
        back_populates="work_experience",
    )