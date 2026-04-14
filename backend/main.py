from fastapi import FastAPI
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from openai import OpenAI
import json
from datetime import date
from prompts import get_system_prompt
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
client = OpenAI(
    api_key=os.getenv("DASHSCOPE_API_KEY"),
    base_url="https://dashscope.aliyuncs.com/compatible-mode/v1"
)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"]
)

class ParseRequestClass(BaseModel):
    text:str
@app.post("/parse")
def parse(request:ParseRequestClass):
    today = date.today().isoformat()
    response = client.chat.completions.create(
        model = "qwen-turbo",
        messages = [
            {"role" : "system", "content" :get_system_prompt(today)},
            {"role" : "user", "content" : f"<input>{request.text}</input>"}
        ]
    )
    raw = response.choices[0].message.content
    #print("Raw Response:", raw) # 调试用，打印AI的原始回复
    try:
        result = json.loads(raw)
    except json.JSONDecodeError:
        return {"error": "JSON解析错误"}
    
    return result
    
