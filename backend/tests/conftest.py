import pytest

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


from app.models.base import Base


# Import all models so metadata is registered
from app.models.user import User
from app.models.company import Company
from app.models.job import Job
from app.models.subscription import Subscription
from app.models.subscription_plan import SubscriptionPlan
from app.models.plan_feature import PlanFeature
from app.models.payment import Payment



TEST_DATABASE_URL = (
    "postgresql://careerado:careerado@postgres:5432/careerado_test"
)


engine = create_engine(
    TEST_DATABASE_URL
)


TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)



@pytest.fixture
def db():

    Base.metadata.create_all(
        bind=engine
    )


    session = TestingSessionLocal()


    try:

        yield session

    finally:

        session.close()

        Base.metadata.drop_all(
            bind=engine
        )



@pytest.fixture
def employer_user(db):

    user = User(
        email="test@example.com",
        password_hash="hash",
        name="Test Employer",
        role="employer",
    )


    db.add(user)

    db.commit()

    db.refresh(user)


    return user



@pytest.fixture
def company(
    db,
    employer_user,
):

    company = Company(
        owner_id=employer_user.id,
        name="Test Company",
    )


    db.add(company)

    db.commit()

    db.refresh(company)


    return company



@pytest.fixture
def free_plan(db):

    plan = SubscriptionPlan(
        name="Free",
        price=0,
        active=True,
    )


    feature = PlanFeature(
        job_limit=3,
        featured_jobs=False,
        analytics=False,
    )


    plan.features.append(feature)


    db.add(plan)

    db.commit()

    db.refresh(plan)


    return plan



@pytest.fixture
def business_plan(db):

    plan = SubscriptionPlan(
        name="Business",
        price=2999,
        active=True,
    )


    feature = PlanFeature(
        job_limit=-1,
        featured_jobs=True,
        analytics=True,
    )


    plan.features.append(feature)


    db.add(plan)

    db.commit()

    db.refresh(plan)


    return plan