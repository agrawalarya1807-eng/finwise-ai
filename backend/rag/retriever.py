import os
import joblib
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from typing import List, Dict

cur_dir = os.path.dirname(os.path.abspath(__file__))
INDEX_PATH = os.path.join(cur_dir, "financial_rag_index.joblib")

_rag_cache = None


def get_rag_index():
    global _rag_cache
    if _rag_cache is not None:
        return _rag_cache

    if os.path.exists(INDEX_PATH):
        try:
            _rag_cache = joblib.load(INDEX_PATH)
            return _rag_cache
        except Exception as e:
            print(f"Error loading RAG index: {e}")
    
    # If not found, build now
    try:
        from rag.build_index import build_and_save_index
    except ImportError:
        from build_index import build_and_save_index
    _rag_cache = build_and_save_index()
    return _rag_cache


def retrieve_relevant_context(query: str, top_k: int = 3) -> List[Dict[str, str]]:
    """
    Retrieves top_k relevant educational financial chunks based on query similarity.
    """
    index_data = get_rag_index()
    if not index_data:
        return []

    vectorizer = index_data["vectorizer"]
    matrix = index_data["matrix"]
    chunks = index_data["chunks"]

    query_vec = vectorizer.transform([query])
    scores = cosine_similarity(query_vec, matrix)[0]

    # Rank by score descending
    top_indices = np.argsort(scores)[::-1][:top_k]

    results = []
    for idx in top_indices:
        results.append({
            "topic": chunks[idx]["topic"],
            "text": chunks[idx]["text"],
            "score": float(scores[idx])
        })

    return results
