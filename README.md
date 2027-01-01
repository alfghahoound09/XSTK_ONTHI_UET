# Xác suất thống kê UET

Kho tài liệu học phần **UET.MAT1052** (Xác suất thống kê) kèm web luyện thi cuối kỳ chạy trực tiếp trên trình duyệt.

Web luyện thi trực tuyến: https://alfghahoound09.github.io/XSTK_ONTHI_UET/

## Cấu trúc thư mục

```text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml         # Deploy thư mục web ôn thi/ lên GitHub Pages
├── Bài giảng và bài tập/            # 20 file: slide week00 đến week15 (kèm week03_plotnine), 3 notebook tuần 5-7, dữ liệu Kristen Gilbert
├── Files/                           # 15 file: đề cương học phần UET.MAT1052 và problem_set_01 đến 15 (không có tuần 8)
├── Hướng dẫn tự học/                # Giới hạn ôn thi cuối kỳ (dạng đề không dùng máy tính bỏ túi)
├── Học liệu bắt buộc/               # STAT20_in_Vietnamese_2026.10.05.html và tutorial_plotnine_palmer.html
├── datasets/                        # 24 file: bộ dữ liệu chính (CSV, README.md, download_datasets.py)
├── datasets_2/                      # 32 file: bộ dữ liệu bổ sung và 4 file mô tả (Markdown)
├── web ôn thi/                      # Web tĩnh luyện thi cuối kỳ
│   ├── web_on_thi_html.html         # Giao diện chính (mở trực tiếp bằng file:// hoặc qua GitHub Pages)
│   ├── css/
│   │   └── styles.css               # Bố cục hai cột, dark mode, định dạng LaTeX, bảng và in ấn
│   ├── data/
│   │   ├── mcq-bank.js              # 128 câu trắc nghiệm (T1-4: 40, T5-8: 33, T9-12: 33, T13-15: 22)
│   │   ├── essay-bank.js            # 30 câu tự luận (5 nhóm: 7/7/6/6/4)
│   │   ├── questions-latex.js       # Bản LaTeX cho câu hỏi, phương án và đề tự luận
│   │   └── explanations-latex.js    # Lời giải chi tiết từng bước bằng LaTeX cho đủ 158 câu
│   └── js/
│       ├── theme-init.js            # Áp dụng chế độ sáng hoặc tối trước khi hiển thị trang
│       └── app.js                   # Trộn đề 8+8+7+7 chống lặp, chấm điểm, KaTeX fallback, lưu lịch sử, xuất JSON và làm lại câu sai
├── .gitignore
└── README.md
```

## Web luyện thi cuối kỳ

- Mở trực tiếp `web ôn thi/web_on_thi_html.html` trên máy hoặc truy cập https://alfghahoound09.github.io/XSTK_ONTHI_UET/.
- Mỗi đề rút 30 câu trắc nghiệm cân bằng 4 khối tuần (Tuần 1-4: 8, Tuần 5-8: 8, Tuần 9-12: 7, Tuần 13-15: 7; ưu tiên theo trọng số `Mẫu : Slide : Đề GK = 5 : 2 : 1`) và 5 câu tự luận (1 câu mỗi nhóm, ưu tiên câu gắn `Mẫu` ôn thi hơn câu cũ theo trọng số 4:1), không lặp lại đề liền trước.
- Chế độ **Thi thử** ẩn giải thích tới khi nộp bài; chế độ **Ôn tập** hiện nút xem giải thích chi tiết ở từng câu.
- Công thức toán hiển thị bằng KaTeX khi có mạng và tự chuyển về HTML sẵn có khi offline.
- Lưu lịch sử thi thử tự động khi nộp bài vào `localStorage`, xem lại đúng đề đã làm kèm lọc câu sai/chưa làm/đúng, xuất file JSON và lọc làm lại các câu sai hoặc chưa làm.
- Hỗ trợ tô sáng (highlight) chữ bằng thao tác giữ chuột trái và kéo trong cả chế độ **Thi thử** và **Ôn tập** (bấm vùng tô để bỏ, đúp chuột trong phương án).
