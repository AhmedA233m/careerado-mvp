from datetime import datetime

from sqlalchemy import ForeignKey, String, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base


class Education(Base):
    __tablename__ = "candidate_education"


    id: Mapped[int] = mapped_column(
        primary_key=True
    )


    candidate_profile_id: Mapped[int] = mapped_column(
        ForeignKey("candidate_profiles.id"),
        nullable=False,
    )


    institution: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )


    degree: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )


    field_of_study: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )


    start_year: Mapped[int | None] = mapped_column(
        nullable=True,
    )


    end_year: Mapped[int | None] = mapped_column(
        nullable=True,
    )


    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )


    candidate_profile = relationship(
        "CandidateProfile",
        back_populates="education",
    )