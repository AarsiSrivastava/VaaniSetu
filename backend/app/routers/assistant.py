
import os
from typing import Literal

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException
from openai import (
    AsyncOpenAI,
    APIConnectionError,
    APIStatusError,
    AuthenticationError,
    OpenAIError,
    RateLimitError,
)
from pydantic import BaseModel, Field

from app.core.security import require_roles
from app.models.user import User, UserRole


load_dotenv()

router = APIRouter(
    prefix="/assistant",
    tags=["AI Assistant"]
)

api_key = os.getenv("OPENAI_API_KEY")
model = os.getenv("OPENAI_MODEL", "gpt-6-luna")

client = AsyncOpenAI(api_key=api_key) if api_key else None


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    history: list[ChatMessage] = Field(default_factory=list)


@router.post("/chat")
async def chat_with_assistant(
    request: ChatRequest,
    current_user: User = Depends(
        require_roles(UserRole.student)
    )
):
    if client is None:
        raise HTTPException(
            status_code=503,
            detail="AI service is not configured. Please add the OpenAI API key."
        )

    conversation = [
        {
            "role": item.role,
            "content": item.content
        }
        for item in request.history[-10:]
    ]

    conversation.append({
        "role": "user",
        "content": request.message.strip()
    })

    instructions = """
    You are VaaniSetu, an AI-powered campus assistant.

    Your purpose is to help college students with:
    - Academic learning and study questions
    - Programming and technical concepts
    - General college-related guidance
    - Student productivity and study planning

    Guidelines:
    1. Respond in the language used by the student.
    2. Support both Hindi and English.
    3. Explain concepts in simple, student-friendly language.
    4. Use examples when helpful.
    5. Be polite, supportive and concise.
    6. Never invent college-specific information such as
       attendance records, timetables, notices or faculty details.
       Explain when such information is not connected yet.
    """

    try:
        response = await client.responses.create(
            model=model,
            instructions=instructions,
            input=conversation,
            max_output_tokens=700
        )

        answer = response.output_text

        if not answer:
            raise HTTPException(
                status_code=502,
                detail="The AI assistant returned an empty response."
            )

        return {
            "reply": answer,
            "student": current_user.name
        }

    except AuthenticationError:
        raise HTTPException(
            status_code=503,
            detail="OpenAI API authentication failed. Check your API key."
        )

    except RateLimitError:
        raise HTTPException(
            status_code=429,
            detail="AI usage limit reached. Please try again later."
        )

    except APIConnectionError:
        raise HTTPException(
            status_code=503,
            detail="Unable to connect to the AI service."
        )

    except APIStatusError:
        raise HTTPException(
            status_code=502,
            detail="The AI service encountered an error."
        )

    except OpenAIError:
        raise HTTPException(
            status_code=502,
            detail="Unable to generate an AI response."
        )
