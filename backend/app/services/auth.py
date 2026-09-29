from sqlalchemy.orm import Session

from app.models.user import User
from app.core.security import hash_password, verify_password
from app.schemas.auth import RegisterRequest


def create_user(
    db: Session,
    user_data: RegisterRequest,
) -> User:

    existing_user = (
        db.query(User)
        .filter(User.email == user_data.email)
        .first()
    )

    if existing_user:
        raise ValueError("Email already registered")


    user = User(
        email=user_data.email,
        password_hash=hash_password(
            user_data.password
        ),
        name=user_data.name,
        role=user_data.role,
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user



def authenticate_user(
    db: Session,
    email: str,
    password: str,
) -> User | None:

    user = (
        db.query(User)
        .filter(User.email == email)
        .first()
    )

    if not user:
        return None


    if not user.password_hash:
        return None


    if not verify_password(
        password,
        user.password_hash,
    ):
        return None


    return user