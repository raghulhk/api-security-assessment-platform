import logging

from app.scanners.cors_scanner import (
    CORSScanner
)

from app.scanners.idor_scanner import (
    IDORScanner
)

from app.scanners.rate_limit_scanner import (
    RateLimitScanner
)

from app.scanners.sensitive_data_scanner import (
    SensitiveDataScanner
)

from app.reports.report_generator import (
    ReportGenerator
)

from app.services.finding_service import (
    FindingService
)

from app.services.scan_service import (
    ScanService
)
from app.scanners.security_headers_scanner import (
    SecurityHeadersScanner
)


logger = logging.getLogger(__name__)


class ScanEngine:
    def __init__(
        self,
        target_url: str,
        db
    ):
        self.target_url = target_url

        self.db = db

        self.findings = []

    async def run_scan(self):
        logger.info(
            f"Starting full scan for {self.target_url}"
        )

        scanners = [
            CORSScanner(self.target_url),

            IDORScanner(self.target_url),

            RateLimitScanner(
                self.target_url
            ),

            SensitiveDataScanner(
                self.target_url
            ),
            SecurityHeadersScanner(
                self.target_url
            )
        ]

        for scanner in scanners:
            try:
                results = await scanner.scan()

                self.findings.extend(
                    results
                )

            except Exception as exc:
                logger.error(
                    f"Scanner failed: {type(exc).__name__} - {exc}"
                )

        await FindingService.save_findings(
            self.db,
            self.findings
        )

        report_generator = ReportGenerator(
            target=self.target_url,
            findings=self.findings
        )

        json_report = (
            report_generator.generate_json_report()
        )

        html_report = (
            report_generator.generate_html_report()
        )

        await ScanService.create_scan(
            db=self.db,
            target_url=self.target_url,
            total_findings=len(
                self.findings
            ),
            json_report=json_report,
            html_report=html_report
        )

        logger.info(
            "Scan completed successfully"
        )

        return {
            "target": self.target_url,

            "total_findings": len(
                self.findings
            ),

            "findings": self.findings,

            "json_report": json_report,

            "html_report": html_report
        }