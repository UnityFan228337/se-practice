import sys

from logic import reserve
from output import format_output


def memory_storage(name: str, seats: int) -> None:
    return None


def failing_storage(name: str, seats: int) -> None:
    raise RuntimeError("intentional test failure")


def main() -> int:
    existing: set[tuple[str, int]] = set()
    storage = memory_storage

    if len(sys.argv) == 2 and sys.argv[1].lower() == "test":
        cases = [
            ("Alice", 2),
            ("Bob", 1),
            ("Cara", 4),
            ("Dana", 0),
            ("Dana", 5),
            ("Eve", 2.5),
            ("N" * 51, 2),
        ]
        for name, seats in cases:
            result, existing = reserve(name, seats, storage, existing)
            print(format_output(result))

        repeated_existing: set[tuple[str, int]] = set()
        result, repeated_existing = reserve("Alice", 2, storage, repeated_existing)
        print(format_output(result))
        result, repeated_existing = reserve("Alice", 2, storage, repeated_existing)
        print(format_output(result))
        result, existing = reserve("Dana", 2, failing_storage, existing)
        print(format_output(result))
        return 0

    if len(sys.argv) != 3:
        print("Usage: python main.py NAME SEATS")
        print("       python main.py test")
        return 2

    try:
        seats = int(sys.argv[2])
    except ValueError:
        result = "Seats must be a whole number"
    else:
        if "." in sys.argv[2]:
            result = "Seats must be a whole number"
        else:
            result, existing = reserve(sys.argv[1], seats, storage, existing)
    print(format_output(result))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
