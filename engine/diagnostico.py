
import json
import re
from pathlib import Path
from functools import lru_cache

CAMINHO_DADOS = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "expressoes.json"
)


@lru_cache(maxsize=1)
def carregar_expressoes():
    """Carrega as expressões e mantém os dados em cache."""
    with CAMINHO_DADOS.open("r", encoding="utf-8") as arquivo:
        return json.load(arquivo)


def diagnosticar(frase):
    """
    Identifica expressões cadastradas.
    Não julga automaticamente se são erros.
    """

    if not isinstance(frase, str) or not frase.strip():
        return []

    achados = []

    for item in carregar_expressoes():

        # Separa a expressão em palavras
        palavras = item["expressao"].strip().split()

        # Permite espaços variáveis entre as palavras
        padrao = r"\s+".join(
            re.escape(palavra) for palavra in palavras
        )

        # Procura a expressão sem diferenciar maiúsculas
        # e minúsculas, respeitando os limites das palavras
        resultado = re.search(
            r"(?<!\w)" + padrao + r"(?!\w)",
            frase,
            flags=re.IGNORECASE
        )

        if resultado:
            achados.append({
                "expressao": item["expressao"],
                "categoria": item["categoria"],
                "observacao": item["observacao"],
                "alternativas": item["alternativas"]
            })

    return achados
