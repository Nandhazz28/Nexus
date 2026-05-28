def calculate_risk(open_ports):

    count = len(open_ports)

    if count >= 8:

        return "High"

    elif count >= 4:

        return "Medium"

    return "Low"