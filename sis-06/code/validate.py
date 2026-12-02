from typing import Any


def validate_request(name: Any, seats: Any) -> tuple[str | None, str | None]:
    if not isinstance(name, str) or not name.strip():
        return None, "Name is required"
    name = name.strip()
    if len(name) > 50:
        return None, "Name must be 50 characters or fewer"
    if isinstance(seats, bool) or not isinstance(seats, int):
        return None, "Seats must be a whole number"
    if seats < 1 or seats > 4:
        return None, "Seats must be between 1 and 4"
    return name, None
