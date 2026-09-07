from pydantic import BaseModel, EmailStr

from uuid import UUID


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: UUID
    email: EmailStr
    name: str
    role: str

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"