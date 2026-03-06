🛡️ Sistema de Comparar Vingadores
Este projeto é um simulador de atributos para personagens do universo Marvel.

🛠️ Ferramentas Necessárias
1. Visual Studio Code (VS Code)
Você pode instalar o editor de três formas:

Site Oficial: Baixe o instalador em code.visualstudio.com.

Terminal (Windows - PowerShell/CMD):

Bash
winget install -e --id Microsoft.VisualStudioCode
Terminal (Linux - Ubuntu/Zorin/Debian):

Bash
sudo snap install --classic code

2. Git e Node.js
Windows (via terminal):

Bash
winget install -e --id Git.Git
winget install -e --id OpenJS.NodeJS
Linux (via terminal):

Bash
sudo apt update
sudo apt install git nodejs npm
📥 Instalando Dependências do Projeto
Para garantir que seu ambiente possui tudo o que está listado no arquivo requirements.txt, execute o seguinte comando no terminal:

Bash
# No Windows/Linux, use este prompt para validar as versões instaladas
node -v && git --version && code -v
Nota: Como este projeto utiliza JavaScript puro (Vanilla JS), o arquivo requirements.txt serve como um guia de compatibilidade de ambiente.

🚀 Como Executar
Abra a pasta no VS Code.

Abra o terminal integrado (Ctrl + ').

Digite:

Bash
node vingadores.js

🔍 Onde está o Easter Egg?
Linha 46 e 47 em vingadores.js: link suspeito