from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.repositories import asset_repository
from app.schemas.asset import AssetCreate, AssetUpdate, AssetResponse


router = APIRouter(
    prefix="/assets",
    tags=["Assets"]
)


@router.post(
    "/",
    response_model=AssetResponse,
    status_code=status.HTTP_201_CREATED
)
def create_asset(
    asset_data: AssetCreate,
    db: Session = Depends(get_db)
):
    return asset_repository.create(db, asset_data)


@router.get(
    "/",
    response_model=list[AssetResponse]
)
def get_assets(db: Session = Depends(get_db)):
    return asset_repository.get_all(db)


@router.get(
    "/{asset_id}",
    response_model=AssetResponse
)
def get_asset(
    asset_id: int,
    db: Session = Depends(get_db)
):
    asset = asset_repository.get_by_id(db, asset_id)

    if asset is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activo tecnológico no encontrado"
        )

    return asset


@router.patch(
    "/{asset_id}",
    response_model=AssetResponse
)
def update_asset(
    asset_id: int,
    asset_data: AssetUpdate,
    db: Session = Depends(get_db)
):
    asset = asset_repository.get_by_id(db, asset_id)

    if asset is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activo tecnológico no encontrado"
        )

    return asset_repository.update(db, asset, asset_data)


@router.delete(
    "/{asset_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_asset(
    asset_id: int,
    db: Session = Depends(get_db)
):
    asset = asset_repository.get_by_id(db, asset_id)

    if asset is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activo tecnológico no encontrado"
        )

    asset_repository.delete(db, asset)