from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.asset import Asset
from app.schemas.asset import AssetCreate, AssetUpdate


def get_all(db: Session):
    statement = select(Asset).order_by(Asset.id.desc())
    return db.scalars(statement).all()


def get_by_id(db: Session, asset_id: int):
    return db.get(Asset, asset_id)


def create(db: Session, asset_data: AssetCreate):
    asset = Asset(**asset_data.model_dump())

    db.add(asset)
    db.commit()
    db.refresh(asset)

    return asset


def update(db: Session, asset: Asset, asset_data: AssetUpdate):
    update_data = asset_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(asset, field, value)

    db.commit()
    db.refresh(asset)

    return asset


def delete(db: Session, asset: Asset):
    db.delete(asset)
    db.commit()