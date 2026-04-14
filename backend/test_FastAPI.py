# #创建一个 FastAPI 应用，有一个 POST 接口 /register，接收用户注册信息：用户名（字符串）、年龄（整数）、邮箱（字符串）。
# # 要求：

# # 如果年龄小于 18，返回 400 错误，提示"未成年人无法注册"
# # 如果一切正常，返回 {"message": "注册成功", "username": "xxx"}

# from fastapi import FastAPI, HTTPException
# from pydantic import BaseModel

# app = FastAPI()

# class UserCheck(BaseModel):
#     username: str
#     age: int
#     email: str

# @app.post("/register")
# def register(user:UserCheck):
#     if user.age<18:
#         raise HTTPException(status_code=400,detail="未成年人无法注册")
#     return{"message":"注册成功","username":user.username}