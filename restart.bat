@echo off
echo 스트레스 인사이트 대시보드 서버를 재시작합니다...
echo.
echo 포트 4000에서 실행 중인 프로세스를 종료합니다...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :4000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
)
timeout /t 2 /nobreak >nul
echo.
echo 서버를 시작합니다...
cd /d %~dp0
node server.cjs

