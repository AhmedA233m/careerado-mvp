from fastapi import APIRouter, Depends

from app.core.permissions import (
    require_candidate,
    require_employer,
)


router = APIRouter(
    prefix="/test",
    tags=["Authorization Test"],
)


@router.get("/candidate")
def candidate_test(
    user = Depends(require_candidate),
):
    return {
        "message": "candidate access granted",
        "user": user.email,
    }


@router.get("/employer")
def employer_test(
    user = Depends(require_employer),
):
    return {
        "message": "employer access granted",
        "user": user.email,
    }