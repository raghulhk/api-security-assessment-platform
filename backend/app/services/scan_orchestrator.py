import logging

from app.scanners.endpoint_discovery import (
    EndpointDiscoveryScanner
)

from app.utils.openapi_parser import OpenAPIParser


logger = logging.getLogger(__name__)


class ScanOrchestrator:
    def __init__(self, target_url: str):
        self.target_url = target_url

        self.results = {
            "discovered_endpoints": [],
            "openapi_endpoints": []
        }

    async def run(self):
        logger.info(
            f"Starting scan orchestration for {self.target_url}"
        )

        discovery_scanner = EndpointDiscoveryScanner(
            self.target_url
        )

        discovered = await discovery_scanner.discover()

        self.results["discovered_endpoints"] = discovered

        for endpoint in discovered:
            if "openapi.json" in endpoint["path"]:
                spec_url = (
                    f"{self.target_url}"
                    f"{endpoint['path']}"
                )

                parser = OpenAPIParser(spec_url)

                openapi_results = await parser.parse()

                self.results[
                    "openapi_endpoints"
                ] = openapi_results

        logger.info("Scan orchestration completed")

        return self.results