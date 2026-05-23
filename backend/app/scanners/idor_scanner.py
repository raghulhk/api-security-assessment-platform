import re
import logging

from app.core.http_client import AsyncHTTPClient

from app.models.finding import SecurityFinding


logger = logging.getLogger(__name__)


class IDORScanner:
    def __init__(self, target_url: str):
        self.target_url = target_url

        self.client = AsyncHTTPClient()

        self.findings = []

    async def scan(self):
        try:
            modified_urls = self.generate_test_urls()

            original_response = await self.client.get(
                self.target_url
            )

            original_text = original_response.text

            for url in modified_urls:
                response = await self.client.get(url)

                if (
                    response.status_code == 200
                    and response.text != original_text
                ):
                    similarity = self.compare_responses(
                        original_text,
                        response.text
                    )

                    if similarity > 0.5:
                        finding = SecurityFinding(
                            vulnerability_name=(
                                "Potential IDOR/BOLA"
                            ),
                            severity="HIGH",
                            risk_score=9,
                            endpoint=url,
                            description=(
                                "Potential unauthorized object access detected"
                            ),
                            proof_of_concept=(
                                f"Modified endpoint: {url}"
                            ),
                            remediation=(
                                "Implement proper authorization checks"
                            )
                        )

                        self.findings.append(
                            finding.model_dump()
                        )

        except Exception as exc:
            logger.error(
                f"IDOR scan failed: {exc}"
            )

        await self.client.close()

        return self.findings

    def generate_test_urls(self):
        matches = re.findall(
            r'/(\d+)',
            self.target_url
        )

        test_urls = []

        if matches:
            original_id = matches[-1]

            for i in range(1, 6):
                new_id = str(
                    int(original_id) + i
                )

                modified_url = self.target_url.replace(
                    original_id,
                    new_id,
                    1
                )

                test_urls.append(modified_url)

        return test_urls

    def compare_responses(
        self,
        original,
        modified
    ):
        original_words = set(
            original.split()
        )

        modified_words = set(
            modified.split()
        )

        common = original_words.intersection(
            modified_words
        )

        similarity = len(common) / max(
            len(original_words),
            1
        )
        print(similarity)
        
        return similarity