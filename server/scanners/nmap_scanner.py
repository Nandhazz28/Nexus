import nmap


def scan_ports(target):

    scanner = nmap.PortScanner()

    scanner.scan(
        hosts=target,
        ports="1-1000",
        arguments="-T4 -F"
    )

    results = []

    for host in scanner.all_hosts():

        for proto in scanner[host].all_protocols():

            ports = scanner[host][proto].keys()

            for port in ports:

                service = scanner[host][proto][port]['name']

                state = scanner[host][proto][port]['state']

                if state == "open":

                    results.append({

                        "port": port,

                        "service": service,

                        "state": state
                    })

    return results