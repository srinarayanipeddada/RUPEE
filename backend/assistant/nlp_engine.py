"""
NLP Financial Assistant Engine
-------------------------------
Routes free-text user queries to either:
  (a) a deterministic "intent handler" that reads live data
      (credit score, savings, loan eligibility), or
  (b) a general LLM call (OpenAI/Gemini) for open-ended financial
      guidance, grounded with the user's financial context.

Swap `call_llm()` with your provider of choice — both OpenAI and Gemini
SDKs are drop-in compatible with the payload shape used here.
"""
import os
import re

INTENT_PATTERNS = {
    'loan_eligibility': re.compile(r'\b(loan|eligib|borrow)\b', re.I),
    'credit_score': re.compile(r'\b(credit score|score)\b', re.I),
    'savings_summary': re.compile(r'\b(sav(e|ing|ed|ings))\b', re.I),
    'improve_health': re.compile(r'\b(improve|better|health|tips|advice)\b', re.I),
}


def detect_intent(message: str) -> str:
    for intent, pattern in INTENT_PATTERNS.items():
        if pattern.search(message):
            return intent
    return 'general'


def handle_loan_eligibility(context: dict) -> str:
    score = context.get('latest_score')
    if score is None:
        return ("I don't have a credit score for you yet. Head to Credit Analysis "
                "and generate one first, then ask me again.")
    eligible = context.get('is_loan_eligible')
    amount = context.get('recommended_loan_amount', 0)
    if eligible:
        return (f"Yes — with a score of {score}, you're eligible for a loan. "
                f"Based on your income and expenses, we recommend up to ₹{amount:,.0f}.")
    return (f"Not right now — your current score is {score}, which is below our "
            "eligibility threshold. Improving your savings rate and transaction "
            "consistency over the next few months can raise this.")


def handle_credit_score(context: dict) -> str:
    score = context.get('latest_score')
    band = context.get('band_label')
    if score is None:
        return "You haven't generated a credit score yet. Visit Credit Analysis to generate one."
    return f"Your current alternative credit score is {score}/1000, rated '{band}'."


def handle_savings_summary(context: dict) -> str:
    savings = context.get('monthly_savings', 0)
    return f"You saved ₹{savings:,.0f} this month based on your recorded transactions."


def handle_improve_health(context: dict) -> str:
    tips = []
    ratio = context.get('income_expense_ratio')
    savings_rate = context.get('savings_rate')
    if ratio is not None and ratio < 1.2:
        tips.append("Your expenses are close to your income — look for one recurring cost to trim.")
    if savings_rate is not None and savings_rate < 0.15:
        tips.append("Try to save at least 15-20% of your income each month.")
    tips.append("Keep transacting regularly through verified channels — consistent activity improves your score.")
    return " ".join(tips)


INTENT_HANDLERS = {
    'loan_eligibility': handle_loan_eligibility,
    'credit_score': handle_credit_score,
    'savings_summary': handle_savings_summary,
    'improve_health': handle_improve_health,
}


def call_llm(message: str, context: dict) -> str:
    """
    Fallback to an LLM for open-ended queries, grounded with the user's
    financial context. Requires OPENAI_API_KEY or GEMINI_API_KEY to be set.
    """
    api_key = os.getenv('OPENAI_API_KEY') or os.getenv('GEMINI_API_KEY')
    if not api_key:
        return ("I can help with credit score, loan eligibility, and savings questions. "
                "For open-ended financial advice, connect an OpenAI/Gemini API key in settings.")

    system_prompt = (
        "You are RUPEE, a financial assistant for users building credit without "
        "traditional credit history. Be concise, encouraging, and specific. "
        f"User context: {context}"
    )

    try:
        from openai import OpenAI
        client = OpenAI(api_key=api_key)
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": message},
            ],
            max_tokens=300,
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"AI assistant is temporarily unavailable ({str(e)}). Please try again shortly."


def generate_response(message: str, context: dict) -> dict:
    intent = detect_intent(message)
    if intent in INTENT_HANDLERS:
        reply = INTENT_HANDLERS[intent](context)
    else:
        reply = call_llm(message, context)
    return {'intent': intent, 'reply': reply}
