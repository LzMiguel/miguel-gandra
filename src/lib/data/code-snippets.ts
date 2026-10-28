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
]
