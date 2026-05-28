from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from database.db import get_db

from database.models import User

from database.schemas import (
    UserCreate,
    UserLogin
)

from auth.password_handler import (
    hash_password,
    verify_password
)

from auth.token_handler import (
    create_token
)

router = APIRouter()


@router.post("/register")
def register(
    user: UserCreate,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        User.username == user.username
    ).first()

    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    hashed = hash_password(
        user.password
    )

    new_user = User(

        username=user.username,

        email=user.email,

        password=hashed
    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return {
        "message":
        "User Registered"
    }


@router.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        User.username == user.username
    ).first()

    if not existing_user:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    valid = verify_password(
        user.password,
        existing_user.password
    )

    if not valid:

        raise HTTPException(
            status_code=401,
            detail="Invalid Password"
        )

    token = create_token(
        existing_user.username
    )

    return {

        "access_token": token,

        "token_type": "bearer"
    }