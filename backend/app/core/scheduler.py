from apscheduler.schedulers.background import BackgroundScheduler

from app.database.session import SessionLocal
from app.services.subscription_expiry import expire_subscriptions



scheduler = BackgroundScheduler()



def run_subscription_expiry():

    db = SessionLocal()

    try:

        expired = expire_subscriptions(db)

        print(
            f"Expired subscriptions: {expired}"
        )


    finally:

        db.close()



def start_scheduler():

    if scheduler.running:
        return


    scheduler.add_job(
        run_subscription_expiry,
        "interval",
        hours=24,
        id="subscription_expiry_job",
        replace_existing=True,
    )


    scheduler.start()