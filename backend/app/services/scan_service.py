from sqlalchemy import select

from app.models.scan import Scan


class ScanService:
    @staticmethod
    async def create_scan(
        db,
        target_url,
        total_findings,
        json_report,
        html_report
    ):
        scan = Scan(
            target_url=target_url,
            total_findings=total_findings,
            json_report=json_report,
            html_report=html_report
        )

        db.add(scan)

        await db.commit()

        await db.refresh(scan)

        return scan

    @staticmethod
    async def get_all_scans(db):
        result = await db.execute(
            select(Scan)
        )

        return result.scalars().all()