import asyncio
import jwt

from app.scanners.jwt_scanner import JWTScanner

from app.reports.report_generator import (
    ReportGenerator
)


token = jwt.encode(
    {
        "user": "admin"
    },
    key="secret",
    algorithm="HS256"
)


async def main():
    scanner = JWTScanner(token)

    findings = await scanner.scan()

    generator = ReportGenerator(
        target="jwt-test",
        findings=findings
    )

    report_path = (
        generator.generate_json_report()
    )

    html_report = (
        generator.generate_html_report()
    )

    print(
        f"JSON Report: {report_path}"
    )

    print(
        f"HTML Report: {html_report}"
    )


asyncio.run(main())