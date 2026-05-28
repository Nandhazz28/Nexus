from sqlalchemy import (
    Column,
    Integer,
    String
)

from database.db import Base


class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    username = Column(
        String,
        unique=True
    )

    email = Column(
        String,
        unique=True
    )

    password = Column(String)


class ScanHistory(Base):

    __tablename__ = "scan_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    target = Column(String)

    risk = Column(String)

    result = Column(String)