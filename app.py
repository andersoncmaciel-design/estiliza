from flask import Flask, render_template, request, jsonify
from engine.diagnostico import diagnosticar
from engine.transformacao import transformar
from engine.estilos import ESTILOS

app = Flask(__name__, static_folder="public", static_url_path="")

@app.get("/")
def index():
    return render_template("index.html", estilos=ESTILOS)

@app.post("/api/analisar")
def analisar():
    dados = request.get_json(silent=True) or {}
    frase = (dados.get("frase") or "").strip()
    if not frase:
        return jsonify({"erro": "Digite uma frase para começar."}), 400
    return jsonify({"diagnostico": diagnosticar(frase)})

@app.post("/api/transformar")
def transformar_frase():
    dados = request.get_json(silent=True) or {}
    frase = (dados.get("frase") or "").strip()
    estilo = dados.get("estilo", "objetivo")
    if not frase:
        return jsonify({"erro": "Digite uma frase para transformar."}), 400
    if estilo not in ESTILOS:
        return jsonify({"erro": "Estilo não reconhecido."}), 400
    resultado = transformar(frase, estilo)
    return jsonify({"frase": resultado, "estilo": ESTILOS[estilo]["nome"]})

if __name__ == "__main__":
    app.run(debug=True)
