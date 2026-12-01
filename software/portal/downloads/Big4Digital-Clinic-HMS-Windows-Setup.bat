@echo off
setlocal EnableExtensions
title Big4Digital Clinic ^& Hospital HMS - Windows Desktop Setup
echo ==============================================================================
echo   BIG4DIGITAL CLINIC ^& HOSPITAL HMS
echo   Windows Desktop App Shortcut Installer ^& Standalone Launcher
echo ==============================================================================
echo.
set "DN_URL=https://big4digital.com/software/portal/?sector=CLINIC_HMS&desktop=1"
set "DN_LINK_NAME=Big4Digital Clinic & Hospital HMS.lnk"
set "DN_DESC=Big4Digital Clinic & Hospital Management System (HMS) - OPD, EMR, Billing & Pharmacy"
set "DN_PROFILE=%LOCALAPPDATA%\Big4Digital\HMS"
if not exist "%DN_PROFILE%" mkdir "%DN_PROFILE%" >nul 2>&1

rem Cleanup obsolete shortcuts explicitly belonging to this HMS installation
if exist "%USERPROFILE%\Desktop\Clinic HMS - Big4Digital POS.lnk" del /f /q "%USERPROFILE%\Desktop\Clinic HMS - Big4Digital POS.lnk" >nul 2>&1
if exist "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Clinic HMS - Big4Digital POS.lnk" del /f /q "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Clinic HMS - Big4Digital POS.lnk" >nul 2>&1
if exist "%USERPROFILE%\Desktop\Clinic HMS - DigitalsNova POS.lnk" del /f /q "%USERPROFILE%\Desktop\Clinic HMS - DigitalsNova POS.lnk" >nul 2>&1
if exist "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Clinic HMS - DigitalsNova POS.lnk" del /f /q "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Clinic HMS - DigitalsNova POS.lnk" >nul 2>&1
if exist "%USERPROFILE%\Desktop\DigitalsNova-Clinic-HMS.lnk" del /f /q "%USERPROFILE%\Desktop\DigitalsNova-Clinic-HMS.lnk" >nul 2>&1

set "DN_BROWSER="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "DN_BROWSER=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined DN_BROWSER if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "DN_BROWSER=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not defined DN_BROWSER if exist "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" set "DN_BROWSER=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
if not defined DN_BROWSER if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" set "DN_BROWSER=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not defined DN_BROWSER if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" set "DN_BROWSER=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not defined DN_BROWSER if exist "%LOCALAPPDATA%\Microsoft\Edge\Application\msedge.exe" set "DN_BROWSER=%LOCALAPPDATA%\Microsoft\Edge\Application\msedge.exe"
if not defined DN_BROWSER if exist "%ProgramFiles%\BraveSoftware\Brave-Browser\Application\brave.exe" set "DN_BROWSER=%ProgramFiles%\BraveSoftware\Brave-Browser\Application\brave.exe"
if not defined DN_BROWSER if exist "%LOCALAPPDATA%\BraveSoftware\Brave-Browser\Application\brave.exe" set "DN_BROWSER=%LOCALAPPDATA%\BraveSoftware\Brave-Browser\Application\brave.exe"

if not defined DN_BROWSER goto :open_default
set "VBS=%TEMP%\b4d_hms_%RANDOM%.vbs"
echo [1/2] Creating Big4Digital HMS Desktop ^& Start Menu shortcuts...
(
  echo Set oWS = WScript.CreateObject^("WScript.Shell"^)
  echo Set oEnv = oWS.Environment^("Process"^)
  echo sUrl = oEnv^("DN_URL"^)
  echo sBrowser = oEnv^("DN_BROWSER"^)
  echo sProfile = oEnv^("DN_PROFILE"^)
  echo sLink = oEnv^("DN_LINK_NAME"^)
  echo sDesc = oEnv^("DN_DESC"^)
  echo sDesktop = oWS.SpecialFolders^("Desktop"^)
  echo sPrograms = oWS.SpecialFolders^("Programs"^)
  echo Set oL1 = oWS.CreateShortcut^(sDesktop ^& "\" ^& sLink^)
  echo oL1.TargetPath = sBrowser
  echo oL1.Arguments = "--app=" ^& Chr^(34^) ^& sUrl ^& Chr^(34^) ^& " --user-data-dir=" ^& Chr^(34^) ^& sProfile ^& Chr^(34^) ^& " --start-maximized"
  echo oL1.Description = sDesc
  echo oL1.IconLocation = sBrowser ^& ",0"
  echo oL1.Save
  echo Set oL2 = oWS.CreateShortcut^(sPrograms ^& "\" ^& sLink^)
  echo oL2.TargetPath = sBrowser
  echo oL2.Arguments = "--app=" ^& Chr^(34^) ^& sUrl ^& Chr^(34^) ^& " --user-data-dir=" ^& Chr^(34^) ^& sProfile ^& Chr^(34^) ^& " --start-maximized"
  echo oL2.Description = sDesc
  echo oL2.IconLocation = sBrowser ^& ",0"
  echo oL2.Save
) > "%VBS%"
cscript //nologo "%VBS%" >nul 2>&1
if exist "%VBS%" del /f /q "%VBS%" >nul 2>&1
:launch_app
echo [2/2] Launching Big4Digital HMS in standalone Desktop App Mode...
start "" "%DN_BROWSER%" --app="%DN_URL%" --user-data-dir="%DN_PROFILE%" --start-maximized
goto :done
:open_default
echo Chromium browser not found in standard directories. Launching default browser...
start "" "%DN_URL%"
:done
echo.
echo Shortcut saved to your Desktop and Start Menu.
echo You can close this window safely.
exit /b 0
