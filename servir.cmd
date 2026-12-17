@echo off
REM ============================================================
REM  Espelho de Palete - servidor local
REM  Publica esta pasta na rede para o coletor acessar.
REM ============================================================
title Espelho de Palete - servidor
cd /d "%~dp0"

set PORTA=8080

echo.
echo  ESPELHO DE PALETE - servidor local
echo  ----------------------------------------------------
echo.
echo  Neste computador:   http://localhost:%PORTA%/
echo.
echo  No coletor / celular, use um destes enderecos:
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  for /f "tokens=1" %%b in ("%%a") do echo      http://%%b:%PORTA%/
)
echo.
echo  ----------------------------------------------------
echo  Deixe esta janela ABERTA enquanto estiver usando.
echo  Para encerrar: feche a janela ou pressione Ctrl+C.
echo.

where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server %PORTA%
) else (
  python -m http.server %PORTA%
)
pause
