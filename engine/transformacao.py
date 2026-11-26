import json
import re
from pathlib import Path
from .estilos import ESTILOS

CAMINHO_DADOS = Path(__file__).resolve().parent.parent / "data" / "expressoes.json"

def carregar_expressoes():
    with CAMINHO_DADOS.open("r", encoding="utf-8") as arquivo:
        return json.load(arquivo)

def transformar(frase, estilo):
    """Aplica substituições cadastradas para o estilo escolhido."""
    if estilo not in ESTILOS:
        raise ValueError("Estilo desconhecido.")

    resultado = frase
    regras = []
    for item in carregar_expressoes():
        alternativa = item["alternativas"].get(estilo)
        if alternativa:
            regras.append((item["expressao"], alternativa))

    # Substitui expressões maiores primeiro para evitar substituições parciais.
    for original, alternativa in sorted(regras, key=lambda regra: len(regra[0]), reverse=True):
        padrao = re.compile(r"(?<!\w)" + re.escape(original) + r"(?!\w)", re.IGNORECASE)
        resultado = padrao.sub(lambda _: alternativa, resultado)

    return resultado
