@echo off
chcp 65001 >nul
title DONG BO GIA PHA HO TRAN VIET NAM LEN GITHUB HT1
cd /d "%~dp0"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; " ^
  "Write-Host '==========================================================================' -ForegroundColor Cyan; " ^
  "Write-Host '   CÔNG CỤ ĐỒNG BỘ 1 CHẠM GIA PHẢ HỌ TRẦN VIỆT NAM LÊN GITHUB (HT1)' -ForegroundColor Yellow; " ^
  "Write-Host '   Kho lưu trữ : https://github.com/thuan-dtp/HT1' -ForegroundColor White; " ^
  "Write-Host '   Web chung   : https://thuan-dtp.github.io/HT1/' -ForegroundColor Green; " ^
  "Write-Host '==========================================================================' -ForegroundColor Cyan; " ^
  "Write-Host ''; " ^
  "if (-not (Test-Path '.git')) { " ^
  "  Write-Host '-> Đang khởi tạo kho Git cục bộ...' -ForegroundColor Yellow; " ^
  "  git init | Out-Null; " ^
  "  git branch -M main | Out-Null; " ^
  "} " ^
  "git config user.name 'Tran Van Thuan'; " ^
  "git config user.email 'thuantvttp@gmail.com'; " ^
  "$remotes = git remote; " ^
  "if ($remotes -contains 'origin') { git remote set-url origin 'https://github.com/thuan-dtp/HT1.git' } else { git remote add origin 'https://github.com/thuan-dtp/HT1.git' }; " ^
  "Write-Host '-> [1/3] Đang kiểm tra & đồng bộ dữ liệu mới nhất từ GitHub HT1 về máy...' -ForegroundColor Cyan; " ^
  "git pull --rebase --autostash origin main 2>$null; " ^
  "Write-Host '-> [2/3] Đang đóng gói các thay đổi trên máy tính...' -ForegroundColor Cyan; " ^
  "git add -A; " ^
  "$status = git status --porcelain; " ^
  "$now = Get-Date -Format 'dd/MM/yyyy HH:mm:ss'; " ^
  "if ($status) { " ^
  "  git commit -m ('Đồng bộ Gia Phả Họ Trần HT1 - ' + $now); " ^
  "} else { " ^
  "  Write-Host '   (Không phát sinh tệp sửa đổi mới, đang kiểm tra đồng bộ nhánh main...)' -ForegroundColor Gray; " ^
  "} " ^
  "Write-Host '-> [3/3] Đang đẩy dữ liệu lên Web chung GitHub HT1...' -ForegroundColor Cyan; " ^
  "git push -u origin main; " ^
  "Write-Host ''; " ^
  "if ($LASTEXITCODE -eq 0) { " ^
  "  Write-Host '==========================================================================' -ForegroundColor Green; " ^
  "  Write-Host '  [THÀNH CÔNG 100%] ĐÃ ĐỒNG BỘ GIA PHẢ HỌ TRẦN LÊN GITHUB HT1!' -ForegroundColor Green; " ^
  "  Write-Host ('  Thời điểm đồng bộ : ' + $now) -ForegroundColor White; " ^
  "  Write-Host '  Kho mã nguồn      : https://github.com/thuan-dtp/HT1' -ForegroundColor White; " ^
  "  Write-Host '  Website trực tuyến: https://thuan-dtp.github.io/HT1/' -ForegroundColor Yellow; " ^
  "  Write-Host '  (Lưu ý: Đợi khoảng 30 - 60 giây để GitHub Pages cập nhật lên web)' -ForegroundColor Gray; " ^
  "  Write-Host '==========================================================================' -ForegroundColor Green; " ^
  "} else { " ^
  "  Write-Host '==========================================================================' -ForegroundColor Red; " ^
  "  Write-Host '  [CHƯA ĐỒNG BỘ ĐƯỢC] Vui lòng kiểm tra kết nối mạng Internet!' -ForegroundColor Red; " ^
  "  Write-Host '==========================================================================' -ForegroundColor Red; " ^
  "}"

echo.
pause
