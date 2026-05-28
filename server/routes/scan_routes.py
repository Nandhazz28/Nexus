from fastapi import (
    APIRouter
)

from pydantic import BaseModel

from scanners.nmap_scanner import scan_ports
from scanners.ssl_scanner import check_ssl
from scanners.header_scanner import scan_headers
from scanners.risk_analyzer import calculate_risk

from utils.target_cleaner import clean_target

router = APIRouter()


class ScanRequest(BaseModel):

    target: str


@router.post("/scan")
def scan(data: ScanRequest):

    target = clean_target(
        data.target
    )

    ports = scan_ports(target)

    ssl_result = check_ssl(target)

    headers = scan_headers(target)

    risk = calculate_risk(ports)

    return {

        "target": target,

        "open_ports": ports,

        "ssl": ssl_result,

        "headers": headers,

        "risk": risk
    }