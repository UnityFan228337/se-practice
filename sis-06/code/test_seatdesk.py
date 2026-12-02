from logic import reserve


def memory_storage(name: str, seats: int) -> None:
    return None


def failing_storage(name: str, seats: int) -> None:
    raise RuntimeError("intentional test failure")


def run():
    existing: set[tuple[str, int]] = set()
    results = []

    for name, seats in [("Alice", 2), ("Bob", 1), ("Cara", 4),
                        ("Dana", 0), ("Dana", 5), ("Eve", 2.5),
                        ("N" * 51, 2)]:
        result, existing = reserve(name, seats, memory_storage, existing)
        results.append(result)

    repeated_existing: set[tuple[str, int]] = set()
    result, repeated_existing = reserve("Alice", 2, memory_storage, repeated_existing)
    results.append(result)
    result, repeated_existing = reserve("Alice", 2, memory_storage, repeated_existing)
    results.append(result)
    result, existing = reserve("Dana", 2, failing_storage, existing)
    results.append(result)

    return results


if __name__ == "__main__":
    print("\n".join(run()))
