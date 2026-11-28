import { CodeSnippet } from '@/types'

export const codeSnippets: CodeSnippet[] = [
  {
    id: 'snippet-sap-connection',
    title: 'Conexão com o SAP GUI via VBA',
    description:
      'Obtém a conexão do SAP GUI Scripting a partir do Excel, com tratamento de erro, e reaproveita ou cria a sessão necessária aguardando a abertura.',
    language: 'vba',
    code: `Option Explicit

' Retorna a primeira conexão aberta do SAP GUI Scripting
Function GetSapConnection() As Object
    Dim SapGuiApp As Object

    On Error Resume Next
    Set SapGuiApp = GetObject("SAPGUI")
    If Err.Number <> 0 Then
        MsgBox "Erro ao tentar conectar ao SAP", vbRetryCancel, "Erro de Script"
        Exit Function
    End If
    On Error GoTo 0

    Set GetSapConnection = SapGuiApp.GetScriptingEngine.Connections.Item(0)
    Set SapGuiApp = Nothing
End Function

' Procura a sessão SESSION_MANAGER; se não existir, cria e espera abrir
Function GetSessionManager() As Object
    Dim connection As Object
    Dim session As Object
    Dim found As Boolean
    Dim count As Integer

    Set connection = GetSapConnection()

    For Each session In connection.Children
        If session.info.transaction = "SESSION_MANAGER" Then
            found = True
            Exit For
        End If
    Next session

    If Not found Then
        count = connection.Children.Count
        connection.Children(0).createsession
        Do While count = connection.Children.Count
            DoEvents
        Loop
        For Each session In connection.Children
            If session.info.transaction = "SESSION_MANAGER" Then Exit For
        Next session
    End If

    Set GetSessionManager = session
End Function`,
    tags: ['VBA', 'Excel', 'SAP', 'Automação'],
    createdAt: '2023-08-04',
  },
  {
    id: 'snippet-vba-print-pdf',
    title: 'Imprimir PDF e fechar o Acrobat com VBA',
    description:
      'Envia um PDF para impressão e fecha a janela do Acrobat usando a API do Windows, com compatibilidade VBA7/32 bits e timeout.',
    language: 'vba',
    code: `Option Explicit

#If VBA7 Then
    Private Declare PtrSafe Function FindWindow Lib "user32.dll" Alias "FindWindowA" (ByVal lpClassName As String, ByVal lpWindowName As String) As LongPtr
    Private Declare PtrSafe Sub Sleep Lib "kernel32.dll" (ByVal dwMilliseconds As Long)
    Private Declare PtrSafe Function SendMessage Lib "user32" Alias "SendMessageA" (ByVal hWnd As LongPtr, ByVal wMsg As Long, ByVal wParam As Long, lParam As Long) As Long
#Else
    Private Declare Function FindWindow Lib "user32.dll" Alias "FindWindowA" (ByVal lpClassName As String, ByVal lpWindowName As String) As Long
    Private Declare Sub Sleep Lib "kernel32.dll" (ByVal dwMilliseconds As Long)
    Private Declare Function SendMessage Lib "user32" Alias "SendMessageA" (ByVal hWnd As Long, ByVal wMsg As Long, ByVal wParam As Long, lParam As Long) As Long
#End If

Public Sub Print_and_Close_PDF(PDFfullName As String)
    Print_PDF PDFfullName
    Find_and_Close_PDF_Window
End Sub

Private Sub Print_PDF(PDFfullName As String)
    Dim folder As String, file As String
    folder = Left(PDFfullName, InStrRev(PDFfullName, "\\"))
    file = Mid(PDFfullName, InStrRev(PDFfullName, "\\") + 1)
    CreateObject("Shell.Application").Namespace(folder).Items.Item(file).InvokeVerb "Print"
End Sub

Private Sub Find_and_Close_PDF_Window()
    #If VBA7 Then
        Dim hWnd As LongPtr
    #Else
        Dim hWnd As Long
    #End If
    Const WM_CLOSE As Long = &H10
    Dim timeOutTime As Date

    timeOutTime = DateAdd("s", 3, Now)
    Do
        DoEvents
        hWnd = FindWindow("AcrobatSDIWindow", vbNullString)
        Sleep 100
    Loop Until hWnd <> 0 Or Now > timeOutTime

    If hWnd <> 0 Then
        Sleep 1000
        SendMessage hWnd, WM_CLOSE, 0&, 0&
    Else
        MsgBox "Janela do Acrobat não encontrada"
    End If
End Sub`,
    tags: ['VBA', 'Windows API', 'Automação', 'PDF'],
    createdAt: '2024-02-08',
  },
  {
    id: 'snippet-gymnoter-epley',
    title: 'Sugestão de carga com a fórmula de Epley',
    description:
      'Do GymNoter: estima o 1RM a partir da última série e sugere cargas de aquecimento, reconhecimento e trabalho, arredondadas para 0,5 kg.',
    language: 'typescript',
    code: `// 1RM = peso * (1 + repetições / 30)
export const calculate1RM = (weight: number, reps: number): number => {
  if (reps === 1) return weight
  return weight * (1 + reps / 30)
}

// % do 1RM conforme o objetivo (repetições-alvo)
export const get1RMPercentage = (reps: number): number => {
  if (reps <= 1) return 0.95
  if (reps <= 3) return 0.9
  if (reps <= 5) return 0.85
  if (reps <= 8) return 0.8
  if (reps <= 12) return 0.75
  if (reps <= 15) return 0.7
  return 0.65
}

// Aquecimento: 40% do 1RM na 1ª série, +5% a cada série seguinte
export const calculateWarmupWeight = (
  oneRM: number,
  setNumber: number = 1,
): number => {
  const percentage = 0.4 + (setNumber - 1) * 0.05
  return Math.round(oneRM * percentage * 2) / 2 // múltiplos de 0,5 kg
}

export const calculateWorkingWeight = (
  oneRM: number,
  targetReps: number,
): number => Math.round(oneRM * get1RMPercentage(targetReps) * 2) / 2`,
    tags: ['TypeScript', 'React Native', 'Treino'],
    createdAt: '2026-02-01',
  },
  {
    id: 'snippet-extract-flow',
    title: 'Documentar fluxos do Power Automate',
    description:
      'Lê o .zip exportado de um fluxo e gera um Markdown com conectores, parâmetros, gatilhos e ações em ordem de execução.',
    language: 'python',
    code: `import glob
import json
import os
import re
import zipfile
from pathlib import Path

ZIP_DIR = r"../zy_files/flows_map/"
ZIP_PATH = r"meu_fluxo.zip"
ZIP_PATH = os.path.join(ZIP_DIR, ZIP_PATH)
OUT_DIR = r"../zz_saida"
MAX_VAL = 400
MAX_JSON_BYTES = 50 * 1024 * 1024

def load_flows(zip_path):
    flows = []
    with zipfile.ZipFile(zip_path) as zf:
        for info in zf.infolist():
            if info.is_dir() or not info.filename.lower().endswith(".json"):
                continue
            if info.file_size > MAX_JSON_BYTES:
                continue
            data = json.loads(zf.read(info).decode("utf-8-sig"))
            props = data.get("properties") if isinstance(data, dict) else None
            definition = props.get("definition") if isinstance(props, dict) else None
            if not isinstance(definition, dict) or not (
                {"triggers", "actions"} & definition.keys()
            ):
                continue

            path = Path(info.filename)
            name = props.get("displayName") or (
                path.parent.name
                if path.name.lower() == "definition.json"
                else path.stem
            )
            flows.append(
                {
                    "name": name,
                    "source": info.filename,
                    "state": props.get("state"),
                    "definition": definition,
                    "connection_refs": props.get("connectionReferences") or {},
                }
            )
    return flows

flows = load_flows(ZIP_PATH)
print(f"{len(flows)} fluxo(s) encontrado(s):")
for f in flows:
    print(" -", f["name"])

NOISE = {"metadata", "operationMetadataId", "$schema", "contentVersion"}

def clean(o):
    if isinstance(o, dict):
        return {k: clean(v) for k, v in o.items() if k not in NOISE}
    if isinstance(o, list):
        return [clean(i) for i in o]
    return o

def short(o, limit=None):
    limit = limit or MAX_VAL
    s = o if isinstance(o, str) else json.dumps(clean(o), ensure_ascii=False, separators=(",", ":"))
    s = s.replace("\`", "'").replace("\\n", " ")
    return s if len(s) <= limit else s[:limit] + "…"

def empty(v):
    return v in (None, "", {}, [])

def order_actions(actions):
    remaining, done, ordered = dict(actions), set(), []
    while remaining:
        ready = [n for n, a in remaining.items()
                 if all(d in done or d not in actions for d in (a.get("runAfter") or {}))]
        if not ready:
            ready = list(remaining)
        for n in ready:
            ordered.append(n)
            done.add(n)
            remaining.pop(n)
    return ordered

def summarize(node):
    t = node.get("type", "?")
    i = node.get("inputs") or {}
    if not isinstance(i, dict):
        return t, i
    host = i.get("host") or {}

    if t.startswith("OpenApiConnection"):
        return f"{host.get('connectionName', '?')} / {host.get('operationId', '?')}", i.get("parameters")
    if t.startswith("ApiConnection"):
        label = f"{str(i.get('method', '')).upper()} {i.get('path', '')}".strip()
        return label, {k: i[k] for k in ("queries", "body") if k in i}
    if t == "Http":
        label = f"{str(i.get('method', '')).upper()} {i.get('uri', '')}".strip()
        return label, {k: i[k] for k in ("headers", "queries", "body", "authentication") if k in i}
    if t == "Workflow":
        return f"child flow: {host.get('workflowReferenceName', '?')}", i.get("body")
    if t == "Recurrence":
        return "agendado", node.get("recurrence")
    if t == "InitializeVariable":
        vs = i.get("variables") or []
        return ", ".join(f"{v.get('name')}:{v.get('type')}" for v in vs), [v.get("value") for v in vs]
    if t in ("SetVariable", "AppendToArrayVariable", "AppendToStringVariable",
             "IncrementVariable", "DecrementVariable"):
        return str(i.get("name")), i.get("value")
    if t == "Request":
        return "HTTP request trigger", node.get("kind") or i.get("schema")
    return t, i

def runtime_notes(node):
    notes = []
    i = node.get("inputs") if isinstance(node.get("inputs"), dict) else {}
    if i.get("retryPolicy"):
        notes.append(f"retry={short(i['retryPolicy'], 120)}")
    rc = node.get("runtimeConfiguration")
    if rc:
        notes.append(f"runtime={short(rc, 160)}")
    if node.get("trackedProperties"):
        notes.append("trackedProperties")
    return notes

def render_actions(actions, depth=0):
    out, pad = [], "  " * depth
    for name in order_actions(actions or {}):
        a = actions[name]
        t = a.get("type", "?")
        label, detail = summarize(a)

        ra = a.get("runAfter") or {}
        after = ", ".join(f"{k}[{'/'.join(v)}]" for k, v in ra.items())
        is_err = any(s != "Succeeded" for v in ra.values() for s in v)

        line = f"{pad}- **{name}** \`{t}\` — {label}"
        if after:
            line += f" · após: {after}"
        if is_err:
            line += " ⚠️ tratamento de erro"
        out.append(line)

        if not empty(detail):
            out.append(f"{pad}  - params: \`{short(detail)}\`")
        for n in runtime_notes(a):
            out.append(f"{pad}  - {n}")

        if t == "If":
            out.append(f"{pad}  - condição: \`{short(a.get('expression'))}\`")
            out.append(f"{pad}  - **Sim:**")
            out += render_actions(a.get("actions"), depth + 2)
            out.append(f"{pad}  - **Não:**")
            out += render_actions((a.get("else") or {}).get("actions"), depth + 2)
        elif t == "Foreach":
            out.append(f"{pad}  - itera sobre: \`{short(a.get('foreach'))}\`")
            out += render_actions(a.get("actions"), depth + 2)
        elif t == "Until":
            out.append(f"{pad}  - até: \`{short(a.get('expression'))}\` · limite: \`{short(a.get('limit'))}\`")
            out += render_actions(a.get("actions"), depth + 2)
        elif t == "Switch":
            out.append(f"{pad}  - expressão: \`{short(a.get('expression'))}\`")
            for cname, c in (a.get("cases") or {}).items():
                out.append(f"{pad}  - **Case {cname}** (= \`{short(c.get('case'))}\`):")
                out += render_actions(c.get("actions"), depth + 2)
            default = (a.get("default") or {}).get("actions")
            if default:
                out.append(f"{pad}  - **Default:**")
                out += render_actions(default, depth + 2)
        elif t == "Scope":
            out += render_actions(a.get("actions"), depth + 1)
    return out

def render_flow(flow):
    d = flow["definition"]
    L = [f"# Fluxo: {flow['name']}", ""]
    L.append(f"- origem no zip: \`{flow['source']}\`")
    if flow.get("state"):
        L.append(f"- estado: \`{flow['state']}\`")

    refs = flow.get("connection_refs") or {}
    if refs:
        L += ["", "## Conectores"]
        for key, r in refs.items():
            api = (r.get("id") or r.get("apiName") or "").split("/")[-1]
            L.append(f"- \`{key}\` → {api or '?'}"
                     + (f" (connection: \`{r['connectionName']}\`)" if r.get("connectionName") else ""))

    params = {k: v for k, v in (d.get("parameters") or {}).items() if k not in ("$connections", "$authentication")}
    if params:
        L += ["", "## Parâmetros"]
        for k, v in params.items():
            L.append(f"- \`{k}\` ({v.get('type')}) default=\`{short(v.get('defaultValue'), 120)}\`")

    L += ["", "## Trigger(s)"]
    for name, trg in (d.get("triggers") or {}).items():
        label, detail = summarize(trg)
        L.append(f"- **{name}** \`{trg.get('type')}\` — {label}")
        if not empty(detail):
            L.append(f"  - params: \`{short(detail)}\`")
        if trg.get("conditions"):
            L.append(f"  - conditions: \`{short(trg['conditions'])}\`")
        for n in runtime_notes(trg):
            L.append(f"  - {n}")

    L += ["", "## Ações (em ordem de execução)"]
    L += render_actions(d.get("actions"))
    return "\\n".join(L) + "\\n"

for flows in glob.glob(ZIP_DIR + '*.zip'):
    flow = load_flows(flows)
    for f in flow:
        print(f['name'])
    for idx, f in enumerate(flow, 1):
        md = render_flow(f)
        safe = re.sub(r"[^\\w\\-. ]+", "_", f["name"]).strip()[:100] or "fluxo"
        path = os.path.join(OUT_DIR, f"{idx:02d}_{safe}.md")
        with open(path, "w", encoding="utf-8") as f:
            f.write(md)`,
    tags: ['Python', 'Power Automate', 'Automação'],
    createdAt: '2026-11-23',
  },
  {
    id: 'snippet-extract-vba',
    title: 'Extrair VBA e fórmulas de planilhas',
    description:
      'Extrai o código VBA de um .xlsm com oletools e mapeia fórmulas e valores de cada aba com openpyxl, em Markdown e JSON.',
    language: 'python',
    code: `import json
import os

import openpyxl
from dotenv import find_dotenv, load_dotenv
from oletools.olevba import VBA_Parser

load_dotenv(find_dotenv(usecwd=True))
FILE_PATH = os.environ["PLANILHA_XLSM"]

vba_parser = VBA_Parser(FILE_PATH)
if not vba_parser.detect_vba_macros():
    print("Nenhuma macro ou código VBA foi encontrado nesta planilha.")
vba_codes = []
for _, _, nome_codigo, codigo_vba in vba_parser.extract_all_macros():
    codigo_vba = codigo_vba.strip()
    codigo_vba = "\\n".join(
        linha for linha in codigo_vba.splitlines()
        if linha.strip()
    )

    vba_codes.append(
        f"## COMPONENTE: {nome_codigo}\\n\\n"
        f"\`\`\`vba\\n{codigo_vba}\\n\`\`\`"
    )
vba_parser.close()

wb_formulas = openpyxl.load_workbook(FILE_PATH, data_only=False, keep_vba=True)
wb_valores = openpyxl.load_workbook(FILE_PATH, data_only=True)

dados_extraidos = {}
texto_markdown = f"# Mapeamento de Estrutura: {os.path.basename(FILE_PATH)}\\n\\n"

for nome_aba in wb_formulas.sheetnames:
    print(f"Processando aba: {nome_aba}")
    ws_f = wb_formulas[nome_aba]
    ws_v = wb_valores[nome_aba]

    dados_extraidos[nome_aba] = {}

    texto_markdown += f"## Aba: {nome_aba}\\n"
    texto_markdown += "| Célula | Conteúdo Extraído |\\n"
    texto_markdown += "|---|---|\\n"

    for row_f, row_v in zip(ws_f.iter_rows(), ws_v.iter_rows()):
        for cell_f, cell_v in zip(row_f, row_v):
            if cell_f.value is None and cell_v.value is None:
                continue
            coordenada = cell_f.coordinate

            if cell_f.data_type == 'f':
                conteudo = {
                    "formula": cell_f.value,
                    "valor": cell_v.value
                }
            else:
                conteudo = cell_v.value

            dados_extraidos[nome_aba][coordenada] = conteudo

            if isinstance(conteudo, dict):
                texto_md_conteudo = f"\`Fórmula: {conteudo['formula']}\` <br> **Valor:** {conteudo['valor']}"
            else:
                texto_md_conteudo = f"{conteudo}"

            texto_md_conteudo = str(texto_md_conteudo).replace("\\n", " | ")

            texto_markdown += f"| **{coordenada}** | {texto_md_conteudo} |\\n"

    texto_markdown += "\\n---\\n\\n"`,
    tags: ['Python', 'VBA', 'Excel', 'Automação'],
    createdAt: '2026-11-23',
  },
  {
    id: 'snippet-read-files',
    title: 'Explorador de arquivos em HTML',
    description:
      'Varre uma árvore de pastas e gera uma página HTML navegável, com busca, datas, tamanho e caminho de cada item.',
    language: 'python',
    code: `import os
from datetime import datetime
from html import escape
from pathlib import Path

from dotenv import find_dotenv, load_dotenv

load_dotenv(find_dotenv(usecwd=True))

ROOT_PATH = os.environ["PASTA_RAIZ"]
OUTPUT_FILE = "zz_saida/explorer_output.html"

def get_creation_time(path: Path) -> str:
    ts = path.stat().st_birthtime
    return datetime.fromtimestamp(ts).strftime("%d/%m/%Y %H:%M:%S")

def get_modified_time(path: Path) -> str:
    return datetime.fromtimestamp(path.stat().st_mtime).strftime("%d/%m/%Y %H:%M:%S")

def format_size(size_bytes: int) -> str:
    value = float(size_bytes)
    for unit in ["B", "KB", "MB", "GB"]:
        if value < 1024:
            return f"{value:.1f} {unit}"
        value /= 1024
    return f"{value:.1f} TB"

def get_icon(path: Path) -> str:
    if path.is_dir():
        return "folder"
    ext = path.suffix.lower()
    icons = {
        ".py": "code",
        ".js": "code",
        ".ts": "code",
        ".html": "web",
        ".css": "palette",
        ".json": "data_object",
        ".md": "article",
        ".txt": "article",
        ".csv": "table_chart",
        ".pdf": "picture_as_pdf",
        ".jpg": "image",
        ".jpeg": "image",
        ".png": "image",
        ".gif": "image",
        ".svg": "image",
        ".webp": "image",
        ".mp4": "movie",
        ".mp3": "audio_file",
        ".zip": "folder_zip",
        ".tar": "folder_zip",
        ".gz": "folder_zip",
        ".exe": "terminal",
        ".sh": "terminal",
        ".bat": "terminal",
        ".sql": "storage",
        ".db": "storage",
        ".xml": "code",
        ".yaml": "code",
        ".yml": "code",
        ".env": "lock",
        ".gitignore": "visibility_off",
        ".xlsx": "grid_on",
        ".xls": "grid_on",
        ".docx": "description",
        ".doc": "description",
        ".pptx": "slideshow",
        ".ppt": "slideshow",
        ".msg": "email",
        ".eml": "email",
    }
    return icons.get(ext, "insert_drive_file")

def build_tree_html(root: Path) -> tuple[str, int, int]:
    html = ""
    total_dirs = 0
    total_files = 0

    try:
        items = sorted(root.iterdir(), key=lambda p: (not p.is_dir(), p.name.lower()))
    except PermissionError:
        return "", 0, 0

    for item in items:
        created = get_creation_time(item)
        modified = get_modified_time(item)
        icon = get_icon(item)

        if item.is_dir():
            sub_html, sub_dirs, sub_files = build_tree_html(item)
            total_dirs += 1 + sub_dirs
            total_files += sub_files

            html += f"""
            <details>
                <summary class="row dir-row">
                    <div class="col-name">
                        <span class="arrow">▶</span>
                        <span class="material-symbols-outlined icon-dir">{icon}</span>
                        <span class="entry-name">{escape(item.name)}</span>
                    </div>
                    <div class="col-path" title="{escape(str(item.resolve()))}">{escape(str(item.resolve()))}</div>
                    <div class="col-date">{created}</div>
                    <div class="col-date">{modified}</div>
                    <div class="col-size">—</div>
                </summary>
                <div class="nested-content">
                    {sub_html}
                </div>
            </details>
            """
        else:
            total_files += 1
            size = format_size(item.stat().st_size)
            ext = item.suffix.lower()
            ext_badge = f'<span class="ext-badge">{escape(ext)}</span>' if ext else ""

            html += f"""
            <div class="row file-row">
                <div class="col-name">
                    <span class="spacer"></span>
                    <span class="material-symbols-outlined icon-file">{icon}</span>
                    <span class="entry-name">{escape(item.name)}</span>
                    {ext_badge}
                </div>
                <div class="col-path" title="{escape(str(item.resolve()))}">{escape(str(item.resolve()))}</div>
                <div class="col-date">{created}</div>
                <div class="col-date">{modified}</div>
                <div class="col-size">{size}</div>
            </div>
            """

    return html, total_dirs, total_files

def build_html_document(
    root: Path, tree_html: str, total_dirs: int, total_files: int
) -> str:
    scan_time = datetime.now().strftime("%d/%m/%Y às %H:%M:%S")

    return f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Explorer — {escape(root.name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Syne:wght@400;600;800&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20,400,0,0" rel="stylesheet">
<style>
  :root {{
    --base:        #0d1117;
    --primary:     #00d084;
    --secondary:   #238636;

    --bg-darker:   #0a0a0a;
    --surface:     rgba(255, 255, 255, 0.05);
    --border:      rgba(255, 255, 255, 0.1);
    --text:        #e2e8f0;
    --muted:       #a0aabf;
    --hover:       rgba(0, 208, 132, 0.1);
    --radius:      10px;
    --mono:        'JetBrains Mono', monospace;
    --sans:        'Syne', sans-serif;
  }}

  * {{ box-sizing: border-box; margin: 0; padding: 0; }}

  body {{
    background: var(--bg-darker);
    color: var(--text);
    font-family: var(--mono);
    font-size: 13px;
    min-height: 100vh;
  }}

  header {{
    padding: 30px 48px;
    border-bottom: 2px solid var(--primary);
    background: var(--base);
    position: sticky; top: 0; z-index: 10;
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
  }}

  .header-top {{
    display: flex; align-items: flex-start;
    justify-content: space-between; gap: 24px;
    flex-wrap: wrap;
  }}

  .title-block {{ display: flex; align-items: center; gap: 16px; }}

  .title-icon {{
    width: 48px; height: 48px; border-radius: 12px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    display: flex; align-items: center; justify-content: center;
    font-size: 24px; flex-shrink: 0;
  }}

  h1 {{
    font-family: var(--sans);
    font-size: 26px; font-weight: 800;
    letter-spacing: -0.5px;
    line-height: 1.1;
  }}

  h1 span {{ color: var(--primary); }}

  .root-path {{
    font-size: 11px; color: var(--muted);
    margin-top: 4px; letter-spacing: 0.5px;
  }}

  .stats {{
    display: flex; gap: 12px; flex-wrap: wrap; align-items: center;
  }}

  .stat-chip {{
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 12px; color: var(--text);
    display: flex; align-items: center; gap: 6px;
  }}
  .stat-chip .material-symbols-outlined {{ color: var(--primary); }}

  .controls {{
    margin-top: 20px;
    display: flex; gap: 10px; flex-wrap: wrap; align-items: center;
  }}

  .btn {{
    border: none;
    padding: 8px 16px;
    border-radius: 6px;
    font-family: var(--sans);
    font-weight: 600;
    font-size: 13px;
    cursor: pointer;
    display: flex; align-items: center; gap: 6px;
    color: white;
    transition: opacity 0.2s, transform 0.1s;
  }}
  .btn:hover {{ opacity: 0.85; }}
  .btn:active {{ transform: scale(0.97); }}
  .btn-primary {{ background: var(--primary); color: #0a0a0a; }}
  .btn-secondary {{ background: var(--secondary); }}

  .tree-wrap {{
    padding: 24px 48px 48px;
    overflow-x: auto;
  }}

  .grid-header {{
    display: grid;
    grid-template-columns: minmax(280px, 3fr) minmax(200px, 3fr) 150px 150px 100px;
    gap: 16px;
    padding: 10px 16px;
    color: var(--primary);
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
    border-bottom: 2px solid var(--border);
    font-weight: bold;
    margin-bottom: 8px;
  }}

  .row {{
    display: grid;
    grid-template-columns: minmax(280px, 3fr) minmax(200px, 3fr) 150px 150px 100px;
    gap: 16px;
    padding: 8px 16px;
    align-items: center;
    border-bottom: 1px solid var(--border);
    transition: background 0.15s;
    border-radius: 4px;
  }}

  .row:hover {{ background: var(--hover); }}

  details {{ margin-bottom: 2px; }}

  summary {{
    cursor: pointer;
    list-style: none;
    user-select: none;
    background: rgba(0, 208, 132, 0.05);
  }}
  summary::-webkit-details-marker {{ display: none; }}

  .nested-content {{
    padding-left: 12px;
    margin-left: 20px;
    border-left: 1px dashed var(--secondary);
    margin-top: 4px;
  }}

  .col-name {{ display: flex; align-items: center; gap: 8px; overflow: hidden; }}
  .col-path {{ color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 11px; }}
  .col-date {{ color: var(--muted); font-size: 12px; white-space: nowrap; }}
  .col-size {{ color: var(--muted); font-size: 12px; text-align: right; }}

  .material-symbols-outlined {{ font-size: 18px; flex-shrink: 0; font-variation-settings: 'FILL' 1; }}
  .icon-dir  {{ color: var(--primary); }}
  .icon-file {{ color: var(--muted); }}

  .arrow {{
    font-size: 10px;
    color: var(--secondary);
    transition: transform 0.2s;
    display: inline-block;
    width: 12px;
  }}
  details[open] > summary .arrow {{ transform: rotate(90deg); }}

  .spacer {{ width: 12px; display: inline-block; }}

  .entry-name {{ font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
  .dir-row .entry-name {{ color: var(--primary); }}

  .ext-badge {{
    font-size: 10px;
    background: var(--secondary);
    color: #fff;
    border-radius: 4px;
    padding: 2px 6px;
    letter-spacing: 0.5px;
    margin-left: auto;
  }}

  footer {{
    text-align: center;
    padding: 20px;
    color: var(--muted);
    font-size: 11px;
    border-top: 1px solid var(--border);
    background: var(--base);
  }}

  ::-webkit-scrollbar {{ width: 8px; height: 8px; }}
  ::-webkit-scrollbar-track {{ background: var(--bg-darker); }}
  ::-webkit-scrollbar-thumb {{ background: var(--primary); border-radius: 4px; }}
</style>
</head>
<body>

<header>
  <div class="header-top">
    <div class="title-block">
      <div class="title-icon">
        <span class="material-symbols-outlined" style="color:#fff;font-size:26px">account_tree</span>
      </div>
      <div>
        <h1>File <span>Tree Explorer</span></h1>
        <div class="root-path">{escape(str(root.resolve()))}</div>
      </div>
    </div>
    <div class="stats">
      <div class="stat-chip">
        <span class="material-symbols-outlined" style="font-size:16px">folder</span>
        <b>{total_dirs}</b> pastas
      </div>
      <div class="stat-chip">
        <span class="material-symbols-outlined" style="font-size:16px">insert_drive_file</span>
        <b>{total_files}</b> arquivos
      </div>
      <div class="stat-chip">
        <span class="material-symbols-outlined" style="font-size:16px">schedule</span>
        {scan_time}
      </div>
    </div>
  </div>

  <div class="controls">
    <div class="search-box">
      <input
        id="searchInput"
        type="text"
        placeholder="Pesquisar nome ou caminho..."
        oninput="filtrarTree()"
      >
      <button class="btn btn-secondary" onclick="limparFiltro()">Limpar</button>
    </div>
    <button class="btn btn-primary" onclick="expandirTudo()">
      <span class="material-symbols-outlined" style="font-size:16px">unfold_more</span> Expandir Tudo
    </button>
    <button class="btn btn-secondary" onclick="recolherTudo()">
      <span class="material-symbols-outlined" style="font-size:16px">unfold_less</span> Recolher Tudo
    </button>
  </div>
</header>

<div class="tree-wrap">
  <div class="grid-header">
    <div>Nome</div>
    <div>Caminho Completo</div>
    <div>Criado em</div>
    <div>Modificado em</div>
    <div style="text-align: right">Tamanho</div>
  </div>

  <div id="treeBody">
    {tree_html}
  </div>
</div>

<footer>
  Gerado por <b>explorer.py</b> · {scan_time}
</footer>

<script>
  function expandirTudo() {{
    document.querySelectorAll('details').forEach(detalhe => {{
      detalhe.open = true;
    }});
  }}

  function recolherTudo() {{
    document.querySelectorAll('details').forEach(detalhe => {{
      detalhe.open = false;
    }});
  }}

  function normalizarTexto(texto) {{
    return (texto || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\\\\u0300-\\\\u036f]/g, '');
  }}

  function filtrarTree() {{
    const termo = normalizarTexto(document.getElementById('searchInput').value.trim());
    const detalhes = document.querySelectorAll('#treeBody details');
    const linhas = document.querySelectorAll('#treeBody .row');

    if (!termo) {{
      detalhes.forEach(detalhe => {{
        detalhe.style.display = '';
        detalhe.open = false;
      }});
      linhas.forEach(linha => {{
        linha.style.display = '';
      }});
      return;
    }}

    detalhes.forEach(detalhe => {{
      const texto = normalizarTexto(detalhe.textContent);
      const match = texto.includes(termo);
      detalhe.style.display = match ? '' : 'none';
      detalhe.open = match;
    }});

    linhas.forEach(linha => {{
      const texto = normalizarTexto(linha.textContent);
      linha.style.display = texto.includes(termo) ? '' : 'none';
    }});
  }}

  function limparFiltro() {{
    const input = document.getElementById('searchInput');
    input.value = '';
    filtrarTree();
    input.focus();
  }}

  document.addEventListener('keydown', event => {{
    if (event.key === 'Escape') {{
      limparFiltro();
    }}
  }});
</script>
</body>
</html>"""

def main():
    root = Path(ROOT_PATH).expanduser().resolve()

    if not root.exists():
        print(f"❌ Caminho não encontrado: {root}")
        return
    if not root.is_dir():
        print(f"❌ O caminho não é uma pasta: {root}")
        return

    print(f"📂 Escaneando: {root}")

    tree_html, total_dirs, total_files = build_tree_html(root)

    print(f"   ✔ {total_dirs} pastas, {total_files} arquivos processados")

    html_final = build_html_document(root, tree_html, total_dirs, total_files)

    out = Path(OUTPUT_FILE)
    out.write_text(html_final, encoding="utf-8")
    print(f"✅ HTML gerado: {out.resolve()}")

if __name__ == "__main__":
    main()`,
    tags: ['Python', 'HTML', 'Automação'],
    createdAt: '2026-11-23',
  },
]
