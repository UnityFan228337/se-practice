from typing import Any, Callable

from validate import validate_request


def reserve(name: Any, seats: Any, storage: Callable[[str, int], None],
            existing: set[tuple[str, int]]) -> tuple[str, set[tuple[str, int]]]:
    valid_name, error = validate_request(name, seats)
    if error:
        return error, existing

    key = (valid_name, seats)
    if key in existing:
        return "Duplicate reservation", existing

    try:
        storage(valid_name, seats)
    except (RuntimeError, OSError):
        return "Storage unavailable", existing
    updated = existing | {key}
    return f"RESERVED: {valid_name}, seats={seats}", updated
