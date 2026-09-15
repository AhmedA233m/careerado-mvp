from uuid import UUID, uuid4

from sqlalchemy import ForeignKey, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin


class Application(Base, TimestampMixin):
    __tablename__ = "applications"

    __table_args__ = (
        UniqueConstraint(
            "candidate_profile_id",
            "job_id",
            name="uq_candidate_job_application",
        ),
    )

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    candidate_profile_id: Mapped[int] = mapped_column(
        ForeignKey("candidate_profiles.id"),
        nullable=False,
    )

    job_id: Mapped[UUID] = mapped_column(
        ForeignKey("jobs.id"),
        nullable=False,
        index=True,
    )

    cover_letter: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )


    # -------------------------------------------------
    # Application-specific resume snapshot
    #
    # This is the resume submitted for this application.
    # It is independent from candidate profile resume.
    # -------------------------------------------------

    resume_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    resume_key: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )


    status: Mapped[str] = mapped_column(
        String(50),
        default="submitted",
        nullable=False,
    )


    candidate_profile = relationship(
        "CandidateProfile",
        back_populates="applications",
    )


    job = relationship(
        "Job",
        back_populates="applications",
    )