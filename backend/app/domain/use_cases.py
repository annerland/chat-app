class GenerateReply:
    def __init__(self, llm_client): self.llm = llm_client
    def __call__(self, messages, stream=False):
        return self.llm.generate(messages, stream=stream)