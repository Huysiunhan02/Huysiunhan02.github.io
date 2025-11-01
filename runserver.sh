#!/data/data/com.termux/files/usr/bin/bash

# Đường dẫn đến thư mục chứa web
cd ~/storage/emulated/0/Documents/Huy\'s\ memories

# In thông báo cho dễ thấy
echo "🚀 Đang khởi chạy server tại http://localhost:8080 ..."
echo "Nhấn Ctrl + C để dừng."

# Chạy Python server
python -m http.server 8080
