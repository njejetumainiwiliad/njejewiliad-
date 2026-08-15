import os
import requests
from flask import Flask, render_template, request
from pypdf import PdfReader
from groq import Groq
import markdown2

app = Flask(__name__)

# Groq API Key
GROQ_API_KEY = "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"
client = Groq(api_key=GROQ_API_KEY)

def read_pdf(file_stream):
    reader = PdfReader(file_stream)
    slides_content = []
    
    # Soma kila ukurasa/slide ya PDF
    for i, page in enumerate(reader.pages):
        extracted = page.extract_text()
        if extracted and extracted.strip():
            slides_content.append(f"--- SLIDE / PAGE {i+1} ---\n{extracted.strip()}")
            
    return "\n\n".join(slides_content)

def process_payment(phone_number, amount):
    """
    Function ya kushughulikia malipo kupitia Payment Gateway (mf. AzamPay / Selcom / Flutterwave).
    """
    if phone_number and len(phone_number) >= 9:
        return True, "Payment Successful"
    return False, "Namba ya simu sio sahihi!"

def generate_questions(slide_text):
    prompt = f"""
    You are Zimamoto AI 🔥, an elite Academic Specialist and Senior University Professor.
    
    CRITICAL LANGUAGE INSTRUCTION:
    - Detect the primary language of the uploaded slide text.
    - If the slides are in English, your ENTIRE response MUST be in English.
    - If the slides are in Swahili, your ENTIRE response MUST be in Swahili.
    - Strictly match the primary language throughout.

    CRITICAL DEPTH & EXPLANATION RULE:
    - Provide thorough and comprehensive explanations for all topics.
    - Whenever discussing advantages, disadvantages, characteristics, steps, features, or functions, list AT LEAST 4 DETAILED POINTS (1, 2, 3, 4) with clear explanations.

    OUTPUT STRUCTURE (Use Markdown):

    # 📚 SECTION 1: OVERVIEW & CORE FOUNDATIONS
    - Comprehensive introduction to the topic/module.
    - Clear definitions of key terms and fundamental background.

    ---
    # 📖 SECTION 2: EXHAUSTIVE SLIDE BREAKDOWN
    - Go through the slides systematically.
    - Explain all concepts with detailed points.

    ---
    # 💡 SECTION 3: KEY FORMULAS & EXAM HIGHLIGHTS
    - Important definitions, formulas, or key takeaways.

    ---
    # ❓ SECTION 4: EXAM-STYLE MCQs (5 Questions)
    - Provide 5 MCQs with Options (A, B, C, D), Correct Answer, and Detailed Explanation.

    ---
    # 📝 SECTION 5: ESSAY QUESTIONS (3 Questions)
    - Provide 3 exam-style essay questions with complete structured Model Answers.

    Slide Content:
    {slide_text[:10000]}
    """
    
    # Imerekebishwa ili isizidi TPM Limit (6000 TPM)
    completion = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.4,
        max_tokens=2000
    )
    return completion.choices[0].message.content

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    if "pdf_file" not in request.files:
        return render_template("index.html", result="❌ Tafadhali pakia faili la PDF.")
    
    file = request.files["pdf_file"]
    phone_number = request.form.get("phone_number", "").strip()

    if file.filename == "":
        return render_template("index.html", result="❌ Hujachagua faili lolote.")
    
    if not phone_number:
        return render_template("index.html", result="❌ Tafadhali weka namba yako ya simu ya malipo.")

    # 1. Hakiki Malipo (TZS 500)
    payment_success, message = process_payment(phone_number, amount=500)
    
    if not payment_success:
        return render_template("index.html", result=f"❌ Malipo yameshindikana: {message}")

    # 2. Malipo yakikamilika, AI inatengeneza Study Guide
    try:
        text_content = read_pdf(file)
        ai_response_raw = generate_questions(text_content)
        
        # Convert Markdown to HTML
        formatted_result = markdown2.markdown(ai_response_raw, extras=["fenced-code-blocks", "tables", "strike", "code-friendly"])
        return render_template("index.html", result=formatted_result, raw_text=ai_response_raw)
    except Exception as e:
        return render_template("index.html", result=f"❌ Tatizo limetokea: {str(e)}")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)