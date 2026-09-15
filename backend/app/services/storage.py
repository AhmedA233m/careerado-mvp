import uuid

import boto3

from botocore.client import Config

from app.core.config import settings



def get_storage_client():

    if not all(
        [
            settings.R2_ENDPOINT_URL,
            settings.R2_ACCESS_KEY,
            settings.R2_SECRET_KEY,
            settings.R2_BUCKET_NAME,
        ]
    ):
        raise RuntimeError(
            "Object storage is not configured"
        )


    return boto3.client(
        "s3",
        endpoint_url=settings.R2_ENDPOINT_URL,
        aws_access_key_id=settings.R2_ACCESS_KEY,
        aws_secret_access_key=settings.R2_SECRET_KEY,
        config=Config(
            signature_version="s3v4",
        ),
    )




def upload_file(
    file,
    folder: str,
):

    client = get_storage_client()


    extension = ""

    if file.filename and "." in file.filename:
        extension = file.filename.split(".")[-1]


    key = (
        f"{folder}/"
        f"{uuid.uuid4()}"
        f".{extension}"
    )


    client.upload_fileobj(
        file.file,
        settings.R2_BUCKET_NAME,
        key,
        ExtraArgs={
            "ContentType": file.content_type,
        },
    )


    return {
        "key": key,
        "url": (
            f"{settings.R2_PUBLIC_URL}/{key}"
        ),
    }




def delete_file(
    key: str,
):

    client = get_storage_client()


    client.delete_object(
        Bucket=settings.R2_BUCKET_NAME,
        Key=key,
    )