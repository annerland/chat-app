from typing import Iterator, Protocol, List, Dict

class LLMClient(Protocol):
    def generate(self, messages: List[Dict[str, str]], stream: bool = False) -> Iterator[str] | str: ...
