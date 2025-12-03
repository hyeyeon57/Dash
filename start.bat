@echo off
chcp 65001 >nul
echo ================================================
echo 스트레스 인사이트 대시보드 서버 시작
echo ================================================
echo.
cd /d %~dp0
echo 현재 디렉토리: %CD%
echo.
echo 서버를 시작합니다...
echo 브라우저에서 http://localhost:4000 을 열어주세요.
echo 서버를 종료하려면 Ctrl+C를 누르세요.
echo.
node server.cjs

