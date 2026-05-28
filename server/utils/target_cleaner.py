def clean_target(target: str):

    target = target.strip()

    target = target.replace(
        "https://", ""
    )

    target = target.replace(
        "http://", ""
    )

    target = target.replace(
        "www.", ""
    )

    target = target.strip("/")

    return target