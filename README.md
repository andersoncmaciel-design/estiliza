# Estiliza!

**Estiliza!** é um laboratório de criatividade textual: uma aplicação web para experimentar maneiras mais claras, expressivas e adequadas de escrever.

## Funcionalidades da primeira versão

- Diagnóstico inicial de clichês, redundâncias e expressões desgastadas.
- Transformações por estilo: acadêmico, objetivo, literário, jornalístico e poético.
- Histórico de versões no navegador.
- Fluxo livre: analisar, transformar, comparar, voltar ou parar quando quiser.
- Backend em Python/Flask e frontend em HTML, CSS e JavaScript.

> Esta versão é um protótipo baseado em regras e expressões cadastradas em `data/expressoes.json`. O diagnóstico é apenas indicativo: não é uma correção gramatical automática nem uma avaliação definitiva de qualidade textual.

## Executar localmente

Requer Python 3.10 ou superior.

```bash
python -m venv .venv
```

Ativar o ambiente:

**Windows (PowerShell):**
```powershell
.venv\\Scripts\\Activate.ps1
```

**Linux/macOS:**
```bash
source .venv/bin/activate
```

Instalar dependências e executar:

```bash
pip install -r requirements.txt
python app.py
```

Abra `http://127.0.0.1:5000` no navegador.

## Estrutura

```text
estiliza/
├── app.py
├── .python-version
├── requirements.txt
├── engine/
├── data/
├── templates/
└── public/
    ├── css/style.css
    └── js/app.js
```

## Publicar no GitHub e conectar à Vercel

1. Crie um repositório no GitHub, por exemplo `estiliza`.
2. Na pasta do projeto, execute:

```bash
git init
git add .
git commit -m "Primeira versão do Estiliza"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/estiliza.git
git push -u origin main
```

3. Entre em [Vercel](https://vercel.com/), escolha **Add New → Project** e importe o repositório `estiliza` do GitHub.
4. Mantenha as configurações detectadas automaticamente e clique em **Deploy**.
5. Depois da primeira publicação, cada `git push` para a branch conectada (normalmente `main`) dispara uma nova implantação.

### Observação sobre os arquivos estáticos

A Vercel recomenda que CSS, JavaScript e imagens fiquem em `public/`, pois esses arquivos são servidos pela CDN. Por isso, o projeto usa `public/css` e `public/js`, com os caminhos `/css/style.css` e `/js/app.js`. A configuração do Flask também aponta para `public`, permitindo testar a aplicação localmente.

O arquivo `app.py` exporta a variável `app`, que é o ponto de entrada reconhecido pela Vercel para aplicações Flask. Não é necessário criar um `vercel.json` para esta estrutura básica.

## Próximas evoluções

1. Expandir o catálogo de expressões e os critérios de diagnóstico.
2. Criar testes automatizados para o motor de transformação.
3. Permitir combinações de estilos e controles de intensidade.
4. Adicionar uma camada de IA generativa para sugerir alternativas contextualizadas, mantendo a decisão com o usuário.
