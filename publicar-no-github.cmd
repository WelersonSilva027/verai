@echo off
setlocal enabledelayedexpansion
title Espelho de Palete - publicar no GitHub Pages
cd /d "%~dp0"

echo.
echo  ============================================================
echo   PUBLICAR O VerAI NO GITHUB PAGES
echo  ============================================================
echo.
echo   ANTES DE CONTINUAR, crie o repositorio vazio em:
echo       https://github.com/new
echo.
echo   - NAO marque "Add a README file"
echo   - Repositorio PUBLICO: o GitHub Pages so funciona em
echo     repositorio privado com plano pago.
echo.
pause
echo.

set /p USUARIO=  Seu usuario do GitHub: 
if "%USUARIO%"=="" echo   Usuario vazio. Encerrando. & pause & exit /b 1

set /p REPO=  Nome do repositorio [verai]: 
if "%REPO%"=="" set REPO=verai

set /p EMAIL=  E-mail para os commits [%USUARIO%@users.noreply.github.com]: 
if "%EMAIL%"=="" set EMAIL=%USUARIO%@users.noreply.github.com

echo.
echo   Publicando em: https://github.com/%USUARIO%/%REPO%
echo.

if not exist ".git" git init -b main
git config user.name "%USUARIO%"
git config user.email "%EMAIL%"

git add -A
git diff --cached --quiet && (echo   Nada novo para enviar.) || git commit -m "VerAI: espelhos de identificacao de paletes em A4 paisagem"

git remote remove origin 2>nul
git remote add origin https://github.com/%USUARIO%/%REPO%.git
git branch -M main

echo.
echo   Enviando... (pode abrir o navegador para voce entrar no GitHub)
echo.
git push -u origin main
if errorlevel 1 (
  echo.
  echo   O envio falhou. Confira se o repositorio existe e se voce
  echo   tem acesso a ele, depois rode este arquivo de novo.
  pause
  exit /b 1
)

echo.
echo  ============================================================
echo   ENVIADO. Falta um passo, so na primeira vez:
echo.
echo   1. Abra https://github.com/%USUARIO%/%REPO%/settings/pages
echo   2. Em "Source", escolha "Deploy from a branch"
echo   3. Branch: main   /  Pasta: / (root)   e clique em Save
echo.
echo   Em cerca de 1 minuto o app estara em:
echo.
echo       https://%USUARIO%.github.io/%REPO%/
echo.
echo   Esse endereco e HTTPS: camera, uso offline e instalacao
echo   na tela inicial funcionam por ele.
echo  ============================================================
echo.
pause
