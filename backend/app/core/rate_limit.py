from collections import deque
from threading import Lock
import time


class SlidingWindowRateLimiter:
    """In-memory sliding-window rate limiter per client key.

    Note: Suitable for single-instance deployments. Use a shared store (e.g. Redis)
    when scaling across multiple API workers or instances.
    """

    def __init__(self, max_requests: int = 10, window_seconds: int = 60) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._buckets: dict[str, deque[float]] = {}
        self._lock = Lock()

    def is_allowed(self, key: str) -> bool:
        now = time.monotonic()
        cutoff = now - self.window_seconds

        with self._lock:
            bucket = self._buckets.setdefault(key, deque())
            while bucket and bucket[0] <= cutoff:
                bucket.popleft()

            if len(bucket) >= self.max_requests:
                return False

            bucket.append(now)
            return True

    def reset(self) -> None:
        with self._lock:
            self._buckets.clear()
