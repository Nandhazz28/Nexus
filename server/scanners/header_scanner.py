import requests


def scan_headers(target):

    try:

        response = requests.get(
            f"https://{target}",
            timeout=5
        )

        headers = response.headers

        security_headers = [

            "Content-Security-Policy",

            "X-Frame-Options",

            "Strict-Transport-Security",

            "X-Content-Type-Options"
        ]

        result = {}

        for header in security_headers:

            result[header] = (

                "Present"

                if header in headers

                else "Missing"
            )

        return result

    except Exception as e:

        return {

            "error": str(e)
        }