from transformers import AutoModelForCausalLM, AutoTokenizer, TextIteratorStreamer
import threading
import os

class HuggingFaceLLMClient:
    def __init__(self, model_id: str, device: str = "auto"):
        
        self.tokenizer = AutoTokenizer.from_pretrained(
            model_id,
            trust_remote_code=True
        )
        
        self.model = AutoModelForCausalLM.from_pretrained(
            model_id,
            trust_remote_code=True,
        )
        
        self.original_chat_template = getattr(self.tokenizer, "chat_template", None)
        self.tokenizer.chat_template = (
            "{% for message in messages %}"
            "{{'<|im_start|>' + message['role'] + '\n' + message['content'] + '<|im_end|>' + '\n'}}"
            "{% endfor %}"
            "{% if add_generation_prompt %}{{ '<|im_start|>assistant\n' }}{% endif %}"
        )  
    def _format(self, messages):
        
        filtered_messages = [msg for msg in messages if msg["role"] != "system"]
        
        formatted = self.tokenizer.apply_chat_template(
            filtered_messages, 
            tokenize=False, 
            add_generation_prompt=True
        )
        return formatted

    def generate(self, messages, stream=False):
        prompt = self._format(messages)
        
        inputs = self.tokenizer(prompt, return_tensors="pt").to(self.model.device)

        if not stream:
            out = self.model.generate(**inputs, max_new_tokens=40, do_sample=True, temperature=0.7)
            text = self.tokenizer.decode(out[0], skip_special_tokens=True)
            
            if "assistant" in text:
                idx = text.lower().rfind("assistant")
                response = text[idx + len("assistant"):].strip(" :\n")
            else:
                response = text.strip()
            
            return response

        streamer = TextIteratorStreamer(self.tokenizer, skip_prompt=True, skip_special_tokens=True)
        gen_kwargs = dict(**inputs, streamer=streamer, max_new_tokens=40, do_sample=True, temperature=0.7)
        thread = threading.Thread(target=self.model.generate, kwargs=gen_kwargs)
        thread.start()
        return streamer
