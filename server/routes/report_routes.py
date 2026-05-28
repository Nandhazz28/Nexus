from fastapi import APIRouter
from fastapi.responses import FileResponse

import os

router = APIRouter()


@router.get("/report/{scan_id}")

def generate_report(scan_id: int):

    report_path = f"reports/report_{scan_id}.txt"

    if not os.path.exists(report_path):

        with open(report_path, "w") as file:

            file.write(
                f"Security Report For Scan ID: {scan_id}\n\n"
            )

            file.write(
                "Risk Level: Medium\n"
            )

            file.write(
                "Open Ports: 80, 443\n"
            )

            file.write(
                "Security Headers Missing\n"
            )

    return FileResponse(

        path=report_path,

        filename=f"report_{scan_id}.txt",

        media_type="text/plain"
    )