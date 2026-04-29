from datetime import datetime, timedelta, timezone
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel
from typing import Annotated
from pwdlib import PasswordHash
import jwt
from jwt.exceptions import InvalidTokenError
import os


SECRET_KEY = "b579aac2136c477d349905c9b69505e0ee81c902c913f58d71dfe4d4b2f671db"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: str | None = None

MASTER_USERNAME = os.getenv("APP_USERNAME", "admin")
MASTER_PASSWORD_HASH = os.getenv("APP_PASSWORD_HASH")

class User(BaseModel):
    username: str
    email: str | None = None
    full_name: str | None = None
    disabled: bool | None = None

class UserInDB(User):
    hashed_password: str

password_hash = PasswordHash.recommended()

# --- UTILS ---
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def verify_password(plain_password, MASTER_PASSWORD_HASH):
    return password_hash.verify(plain_password, MASTER_PASSWORD_HASH)

def get_password_hash(password):
    return password_hash.hash(password)

def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_master_user():
    return UserInDB(
        username=MASTER_USERNAME,
        full_name="Admin",
        hashed_password=MASTER_PASSWORD_HASH,
        disabled=False
    )

def get_user(username: str):
    if username == MASTER_USERNAME:
        return get_master_user()
    return None # Später hier die DB-Abfrage einbauen


def fake_hash_password(password: str):
    return "fakehashed" + password

# --- DEPENDENCIES ---
async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
    # ... (dein JWT Decode Logik)
    user = get_user(username=token_data.username) # Nur noch Username übergeben
    if user is None:
        raise credentials_exception
    return user

async def get_current_active_user(
    current_user: Annotated[User, Depends(get_current_user)],
):
    if current_user.disabled:
        raise HTTPException(status_code=400, detail="Inactive user")
    return current_user


def authenticate_user(username: str, password: str):
    user = get_user(username)
    if not user:
        return False
    # WICHTIG: Prüfen, ob MASTER_PASSWORD_HASH überhaupt gesetzt ist!
    if not MASTER_PASSWORD_HASH:
        print("WARNUNG: APP_PASSWORD_HASH ist nicht gesetzt!")
        return False
    
    if verify_password(password, user.hashed_password):
        return user
    return False