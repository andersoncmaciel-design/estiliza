import json
import re
from pathlib import Path

CAMINHO_DADOS = Path(__file__).resolve().parent.parent / "data" / "expressoes.json"

def carregar_expressoes():
    with CAMINHO_DADOS.open("r", encoding="utf-8") as arquivo:
        return json.load(arquivo)

def diagnosticar(frase):
    """Aponta ocorrências cadastradas; não julga automaticamente se são erros."""
    texto = frase.lower()
    achados = []
    for item in carregar_expressoes():
        padrao = re.escape(item["expressao"].lower())
        if re.search(r"(?<!\w)" + padrao + r"(?!\w)", texto):
            achados.append({
                "expressao": item["expressao"],
                "categoria": item["categoria"],
                "observacao": item["observacao"],
                "alternativas": item["alternativas"]
            })
    return achados
