import os
import json
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
import joblib

cur_dir = os.path.dirname(os.path.abspath(__file__))
KB_PATH = os.path.join(cur_dir, "knowledge_base", "financial_guide.txt")
INDEX_PATH = os.path.join(cur_dir, "financial_rag_index.joblib")


def chunk_knowledge_base(file_path: str):
    """Parses knowledge base markdown/text into structured topic chunks."""
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    raw_sections = content.split("## TOPIC: ")
    chunks = []

    for section in raw_sections:
        section = section.strip()
        if not section or section.startswith("# FINWISE"):
            continue
        lines = section.split("\n", 1)
        topic = lines[0].strip()
        body = lines[1].strip() if len(lines) > 1 else ""
        
        full_text = f"Topic: {topic}\n{body}"
        chunks.append({
            "topic": topic,
            "text": full_text
        })

    return chunks


def build_and_save_index():
    """Builds vector retrieval index from curated financial knowledge base."""
    chunks = chunk_knowledge_base(KB_PATH)
    texts = [c["text"] for c in chunks]

    # Vectorize using TF-IDF with sublinear TF scaling and n-grams for semantic precision
    vectorizer = TfidfVectorizer(
        ngram_range=(1, 2),
        stop_words="english",
        sublinear_tf=True
    )
    matrix = vectorizer.fit_transform(texts)

    payload = {
        "chunks": chunks,
        "vectorizer": vectorizer,
        "matrix": matrix
    }

    joblib.dump(payload, INDEX_PATH)
    print(f"RAG Index built successfully with {len(chunks)} chunks! Saved to {INDEX_PATH}")
    return payload


if __name__ == "__main__":
    build_and_save_index()
