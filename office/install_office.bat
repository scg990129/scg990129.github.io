@echo off
setlocal EnableExtensions
title Microsoft Office ODT Helper (Windows 7)

cd /d "%~dp0"

echo ================================================================
echo   Microsoft Office Deployment Tool Helper (Windows 7)
echo   Recommended setup.exe version: 16.0.14527.20234
echo ================================================================
echo.

rem Locate setup.exe (or officesetup.exe fallback)
set "SETUP_EXE="
if exist "setup.exe" set "SETUP_EXE=setup.exe"
if not defined SETUP_EXE if exist "officesetup.exe" set "SETUP_EXE=officesetup.exe"

if not defined SETUP_EXE (
    echo [ERROR] Could not find setup.exe in:
    echo         "%~dp0"
    echo.
    echo Please place setup.exe ^(recommended version 16.0.14527.20234^)
    echo in the same folder as this .bat file and run again.
    echo.
    pause
    exit /b 1
)

rem Locate XML configuration file
set "CONFIG_XML="
if exist "office365config.xml" set "CONFIG_XML=office365config.xml"
if not defined CONFIG_XML if exist "configuration.xml" set "CONFIG_XML=configuration.xml"

if not defined CONFIG_XML (
    echo [ERROR] Could not find office365config.xml or configuration.xml in:
    echo         "%~dp0"
    echo.
    echo Please place your XML config file in the same folder as this .bat file.
    echo.
    pause
    exit /b 1
)

echo Detected setup tool : %SETUP_EXE%
echo Detected config file: %CONFIG_XML%
echo.

:MENU
echo Choose an action:
echo   [1] Download Office files  ^(%SETUP_EXE% /download %CONFIG_XML%^)
echo   [2] Install / Configure    ^(%SETUP_EXE% /configure %CONFIG_XML%^)
echo   [3] Exit
echo.
set "CHOICE="
set /p "CHOICE=Enter 1, 2, or 3: "

if "%CHOICE%"=="1" goto DOWNLOAD
if "%CHOICE%"=="2" goto CONFIGURE
if "%CHOICE%"=="3" goto END

echo.
echo [WARN] Invalid choice. Please enter 1, 2, or 3.
echo.
goto MENU

:DOWNLOAD
echo.
echo Running: "%SETUP_EXE%" /download "%CONFIG_XML%"
echo Please wait while Office installation files are downloaded...
echo.
"%SETUP_EXE%" /download "%CONFIG_XML%"
echo.
echo Done ^(Exit code: %ERRORLEVEL%^).
echo.
pause
goto END

:CONFIGURE
echo.
echo Running: "%SETUP_EXE%" /configure "%CONFIG_XML%"
echo Please wait while Office is being installed / configured...
echo.
"%SETUP_EXE%" /configure "%CONFIG_XML%"
echo.
echo Done ^(Exit code: %ERRORLEVEL%^).
echo.
pause
goto END

:END
endlocal
exit /b 0
