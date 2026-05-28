import ssl
import socket


def check_ssl(target):

    try:

        context = ssl.create_default_context()

        with socket.create_connection(
            (target, 443),
            timeout=5
        ) as sock:

            with context.wrap_socket(
                sock,
                server_hostname=target
            ) as ssock:

                cert = ssock.getpeercert()

                return {

                    "status": "Valid",

                    "tls_version":
                    ssock.version(),

                    "issuer":
                    str(cert.get("issuer"))
                }

    except Exception as e:

        return {

            "status": "Invalid",

            "error": str(e)
        }