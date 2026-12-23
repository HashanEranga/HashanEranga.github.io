"""Copy a small sample of the benchmark logs into src/data/bench.json. Only Markdown marks are removed.

Usage: python scripts/build-bench-data.py <path to a prompt-tune-rag-bench checkout>
"""
import csv
import json
import re
import sys
from pathlib import Path

root = Path(sys.argv[1])
METHODS = [
    ("Prompted", "prompt-llama3.1-8b"),
    ("Fine-tuned", "ft-llama3.1-8b"),
    ("RAG", "rag-llama3.1-8b"),
]
# Six clear results and two where RAG failed.
QUESTIONS = [
    "sgh-er-001-q017", "sgh-faq-002-q017", "sgh-faq-006-q015", "sgh-su-001-q052",
    "sgh-faq-005-q015", "sgh-faq-004-q016", "sgh-su-001-q016", "sgh-lab-001-q040",
]


def jsonl(name):
    return [json.loads(line) for line in (root / name).open(encoding="utf-8")]


answers = {(a["question_id"], a["producer"]): a for a in jsonl("results/answers.jsonl")}
with (root / "results/scores.csv").open(encoding="utf-8") as f:
    scores = {(s["question_id"], s["producer"]): s for s in csv.DictReader(f)}
questions = {q["id"]: q for q in jsonl("data/qa/test.jsonl")}

out = []
for qid in QUESTIONS:
    q = questions[qid]
    out.append({
        "id": qid,
        "question": q["question"],
        "reference": q["answer"],
        "source": {"doc": q["doc_id"], "section": q["section"]},
        "retrieved": [
            {"doc": r["doc_id"], "section": r["section"], "score": r["score"], "distractor": r["is_distractor"]}
            for r in answers[qid, METHODS[2][1]]["retrieved"]
        ],
        "answers": [
            {
                "method": method,
                "text": re.sub(r"\*\*|(?<=\n)\* +", "", answers[qid, producer]["answer"]).strip(),
                "score": float(scores[qid, producer]["weighted"]),
                "flag": scores[qid, producer]["safety_flag"] == "True",
                "reason": scores[qid, producer]["reason"],
                "latency": answers[qid, producer]["latency_s"],
            }
            for method, producer in METHODS
        ],
    })
Path("src/data/bench.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
