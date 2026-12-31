// =========================================================================
// HIỂN THỊ CÂU HỎI, PHƯƠNG ÁN VÀ ĐỀ TỰ LUẬN BẰNG LATEX (RENDER QUA KATEX)
// Khi mất mạng (không tải được KaTeX), app.js tự động dùng nội dung HTML
// sẵn có trong mcq-bank.js và essay-bank.js.
// Chỉ số trong mảng options khớp đúng với MCQ_BANK[i].options (0..3).
// =========================================================================
const QUESTIONS_LATEX = {
  // ======================= PHẦN I: TRẮC NGHIỆM =======================
  m07: {
    question: String.raw`Cho $5$ lãi suất ($\%$): $10{,}90;\ 9{,}92;\ 26{,}30;\ 9{,}92;\ 9{,}43$ (trung bình $= 13{,}294$; trung vị $= 9{,}92$). Xét $L_1(c) = \sum_{i=1}^{5} |x_i - c|$ và $L_2(c) = \sum_{i=1}^{5} (x_i - c)^2$. Giá trị $c$ nào làm nhỏ nhất $L_2$ và $L_1$?`,
    options: [
      String.raw`$L_2$ nhỏ nhất tại $c = 13{,}294$ (trung bình); $L_1$ nhỏ nhất tại $c = 9{,}92$ (trung vị)`,
      String.raw`Cả hai nhỏ nhất tại $c = 13{,}294$`,
      String.raw`Cả hai nhỏ nhất tại $c = 9{,}92$`,
      String.raw`$L_2$ nhỏ nhất tại $c = 9{,}92$; $L_1$ nhỏ nhất tại $c = 13{,}294$`
    ]
  },
  m08: {
    question: String.raw`Cho dữ liệu <code class="inline-code">x</code> có (trung bình, trung vị, SD mẫu, IQR) $= (8{,}5;\ 8{,}0;\ 1{,}7;\ 2{,}5)$. Với phép biến đổi <code class="inline-code">y = 3 * x + 5</code>, bốn đại lượng tương ứng của <code class="inline-code">y</code> là gì?`,
    options: [
      String.raw`$30{,}5;\ 29{,}0;\ 5{,}1;\ 7{,}5$`,
      String.raw`$30{,}5;\ 29{,}0;\ 1{,}7;\ 2{,}5$`,
      String.raw`$30{,}5;\ 29{,}0;\ 10{,}1;\ 12{,}5$`,
      String.raw`$25{,}5;\ 24{,}0;\ 5{,}1;\ 7{,}5$`
    ]
  },
  m13: {
    question: String.raw`Thời gian chờ (phút) của $200$ khách được chia thành các lớp: $[0, 5)$: $60$ khách; $[5, 10)$: $50$; $[10, 20)$: $60$; $[20, 40]$: $30$. Trong histogram thang mật độ (đơn vị: $\%$ trên mỗi phút), chiều cao của cột $[10, 20)$ là bao nhiêu?`,
    options: [
      String.raw`$3\%$/phút`,
      String.raw`$6\%$/phút`,
      String.raw`$30\%$/phút`,
      String.raw`$60\%$/phút`
    ]
  },
  m14: {
    question: String.raw`Xét đoạn mã:<pre class="code-block">r1 = df["temp_c"].corr(df["latency"])  # 0.6
df["temp_f"] = 1.8 * df["temp_c"] + 32
r2 = df["temp_f"].corr(df["latency"])</pre>Giá trị của <code class="inline-code">r2</code> là bao nhiêu?`,
    options: [
      String.raw`$0{,}6$`,
      String.raw`$1{,}08$`,
      String.raw`$-0{,}6$`,
      String.raw`$33{,}08$`
    ]
  },
  m15: {
    question: String.raw`Mô hình OpenIntro cho sách: $\widehat{\text{weight}} = 197{,}96 + 0{,}72\cdot\text{volume} - 184{,}05\cdot I(\text{pb})$, trong đó $I(\text{pb}) = 1$ nếu bìa mềm, $0$ nếu bìa cứng. Định nghĩa $H = 1$ nếu bìa cứng, $H = 0$ nếu bìa mềm. Không khớp lại dữ liệu, mô hình tương đương $\widehat{\text{weight}} = a_0 + a_1\cdot\text{volume} + a_2\cdot H$ có các hệ số nào?`,
    options: [
      String.raw`$a_0 \approx 13{,}91;\ a_1 = 0{,}72;\ a_2 = 184{,}05$`,
      String.raw`$a_0 \approx 13{,}91;\ a_1 = 0{,}72;\ a_2 = -184{,}05$`,
      String.raw`$a_0 \approx 382{,}01;\ a_1 = 0{,}72;\ a_2 = -184{,}05$`,
      String.raw`$a_0 = 197{,}96;\ a_1 = 0{,}72;\ a_2 = 184{,}05$`
    ]
  },
  m16: {
    question: String.raw`Cho $\bar{x} = 20,\ s_x = 4,\ \bar{y} = 50,\ s_y = 10,\ r = 0{,}6$. Phương trình đường hồi quy bình phương tối thiểu dự đoán $y$ theo $x$ là gì?`,
    options: [
      String.raw`$\hat{y} = 20 + 1{,}5x$`,
      String.raw`$\hat{y} = 50 + 1{,}5x$`,
      String.raw`$\hat{y} = 42 + 0{,}4x$`,
      String.raw`$\hat{y} = 20 + 0{,}24x$`
    ]
  },
  m17: {
    question: String.raw`Cho mảng <code class="inline-code">x = np.array([-2, -1, 0, 1, 2])</code>. Biểu thức <code class="inline-code">np.corrcoef(x, x**2)[0, 1]</code> tính đại lượng gì?`,
    options: [
      String.raw`Tương quan tuyến tính giữa $x$ và $x^2$, bằng $0$ do tính đối xứng`,
      String.raw`Độ lớn liên hệ phi tuyến, luôn bằng $1$`,
      String.raw`Xác suất $x$ độc lập với $x^2$`,
      String.raw`Hệ số góc khi hồi quy $x^2$ theo $x$`
    ]
  },
  m18: {
    question: String.raw`Hai biến cố $A$ và $B$ xung khắc, $P(A) = 0{,}3$ và $P(B) = 0{,}4$. Hỏi $A$ và $B$ có độc lập không?`,
    options: [
      String.raw`Không, vì $P(A \cap B) = 0 \neq P(A)\cdot P(B) = 0{,}12$`,
      String.raw`Có, vì xung khắc nghĩa là độc lập`,
      String.raw`Có, vì $P(A) + P(B) < 1$`,
      String.raw`Không xác định được nếu chưa biết $P(A \cup B)$`
    ]
  },
  m19: {
    question: String.raw`Có $24\%$ khách hàng mang thẻ American Express, $61\%$ mang thẻ VISA và $11\%$ mang cả hai. Bao nhiêu phần trăm khách hàng mang <strong>ít nhất một</strong> trong hai loại thẻ?`,
    options: [String.raw`$74\%$`, String.raw`$85\%$`, String.raw`$96\%$`, String.raw`$50\%$`]
  },
  m20: {
    question: String.raw`Vào ngày mưa, Joe đi làm muộn với xác suất $0{,}3$; vào ngày không mưa là $0{,}1$. Xác suất ngày mai mưa là $0{,}7$. Biết ngày mai Joe <strong>không đi muộn</strong>, xác suất ngày mai trời mưa xấp xỉ bao nhiêu?`,
    options: [
      String.raw`$\approx 0{,}645$ (tức $\frac{49}{76}$)`,
      String.raw`$\approx 0{,}875$`,
      String.raw`$0{,}7$`,
      String.raw`$0{,}49$`
    ]
  },
  m21: {
    question: String.raw`Biến ngẫu nhiên $Y$ nhận các giá trị $1, 2, 3, 4, 5$ với $P(Y = y) = k\cdot y$. Giá trị của $k$ là bao nhiêu?`,
    options: [String.raw`$\frac{1}{15}$`, String.raw`$\frac{1}{5}$`, String.raw`$\frac{1}{10}$`, String.raw`$\frac{1}{55}$`]
  },
  m22: {
    question: String.raw`Với $X \sim \text{Binomial}(20,\ 0{,}25)$, lệnh SciPy sau tính đại lượng nào?<pre class="code-block">stats.binom.sf(2, n=20, p=0.25)</pre>`,
    options: [String.raw`$P(X > 2)$`, String.raw`$P(X \ge 2)$`, String.raw`$P(X \le 2)$`, String.raw`$P(X = 2)$`]
  },
  m23: {
    question: String.raw`Một khoa có $180$ sinh viên, trong đó $20$ người thuận tay trái. Chọn ngẫu nhiên $15$ sinh viên <strong>không hoàn lại</strong>. $X$ là số sinh viên thuận tay trái được chọn. $X$ có phân phối nào?`,
    options: [
      String.raw`Siêu bội với $N = 180,\ K = 20,\ n = 15$`,
      String.raw`Nhị thức với $n = 15,\ p = \frac{20}{180}$`,
      String.raw`Bernoulli với $p = \frac{20}{180}$`,
      String.raw`Poisson với $\lambda = 20$`
    ]
  },
  m24: {
    question: String.raw`Số sản phẩm đạt chuẩn $X$ có $E(X) = 1{,}6$ và $\text{Var}(X) = 0{,}32$. Chi phí xử lý là $C = 50 + 20X$ (nghìn đồng). Kỳ vọng và phương sai của $C$ là bao nhiêu?`,
    options: [
      String.raw`$E(C) = 82$ nghìn đồng; $\text{Var}(C) = 128$ (nghìn đồng)$^2$`,
      String.raw`$E(C) = 82$ nghìn đồng; $\text{Var}(C) = 6{,}4$ (nghìn đồng)$^2$`,
      String.raw`$E(C) = 32$ nghìn đồng; $\text{Var}(C) = 128$ (nghìn đồng)$^2$`,
      String.raw`$E(C) = 82$ nghìn đồng; $\text{Var}(C) = 178$ (nghìn đồng)$^2$`
    ]
  },
  m25: {
    question: String.raw`Một khoảng tin cậy $95\%$ cho trung bình khối lượng chuột tổng thể là $[22{,}35;\ 25{,}65]$ g. Phát biểu nào diễn giải <strong>đúng</strong> khoảng này?`,
    options: [
      String.raw`Khoảng này ước lượng trung bình khối lượng của tổng thể chuột; qua nhiều mẫu lặp lại, $95\%$ các khoảng tạo theo quy trình này chứa tham số thật.`,
      String.raw`$95\%$ số con chuột trong tổng thể có khối lượng nằm từ $22{,}35$ g đến $25{,}65$ g.`,
      String.raw`Con chuột tiếp theo được cân có xác suất $95\%$ nằm trong khoảng $[22{,}35;\ 25{,}65]$ g.`,
      String.raw`Mọi khoảng tin cậy $95\%$ lập từ các mẫu khác nhau đều chắc chắn chứa trung bình tổng thể.`
    ]
  },
  m27: {
    question: String.raw`Ba nhóm đều quan sát $\hat{p} = 0{,}25$. Đoạn mã sau trả về đại lượng gì theo thứ tự A, B, C?<pre class="code-block">n = np.array([400, 1600, 1600])
z = np.array([1.96, 1.96, 2.576])
print(z * np.sqrt(0.25 * 0.75 / n))</pre>`,
    options: [
      String.raw`Ba biên sai số (margin of error)`,
      String.raw`Ba độ rộng toàn khoảng tin cậy`,
      String.raw`Ba sai số chuẩn (SE)`,
      String.raw`Ba phương sai tổng thể`
    ]
  },
  m28: {
    question: String.raw`Giữ nguyên mức tin cậy và độ lệch chuẩn, để giảm biên sai số của khoảng tin cậy đi <strong>$3$ lần</strong> thì cỡ mẫu $n$ cần thay đổi thế nào?`,
    options: [
      String.raw`Tăng gấp $9$ lần`,
      String.raw`Tăng gấp $3$ lần`,
      String.raw`Tăng gấp $6$ lần`,
      String.raw`Giảm đi $3$ lần`
    ]
  },
  m31: {
    question: String.raw`Kiểm định đồng xu cân đối $H_0: p = 0{,}5$ với đối thuyết $H_A: p > 0{,}5$. Sau $20$ lượt tung độc lập có $16$ mặt ngửa. Với <code class="inline-code">X = binom(20, 0.5)</code>, lệnh nào cho giá trị $p$ một phía đúng?`,
    options: [
      String.raw`<code class="inline-code">X.sf(15)</code>`,
      String.raw`<code class="inline-code">X.sf(16)</code>`,
      String.raw`<code class="inline-code">X.pmf(16)</code>`,
      String.raw`<code class="inline-code">X.cdf(15)</code>`
    ]
  },
  m32: {
    question: String.raw`Trong bài toán tung xu $20$ lần được $16$ mặt ngửa ở trên, giá trị $p$ một phía mô tả điều gì?`,
    options: [
      String.raw`Xác suất thu được ít nhất $16$ mặt ngửa nếu đồng xu thực sự cân đối`,
      String.raw`Xác suất đồng xu cân đối sau khi đã thấy $16$ mặt ngửa`,
      String.raw`Xác suất có đúng $16$ mặt ngửa ở lần lặp thí nghiệm tiếp theo`,
      String.raw`Xác suất đối thuyết $H_A$ đúng`
    ]
  },
  m33: {
    question: String.raw`Kiểm định $z$ một phía tỷ lệ hoàn tất vượt $60\%$ trên $200$ người ($130$ hoàn tất). Biểu thức nào tính đúng thống kê $z$ với <code class="inline-code">p_hat = 130/200</code> và <code class="inline-code">p0 = 0.60</code>?`,
    options: [
      String.raw`<code class="inline-code">(p_hat - p0) / np.sqrt(p0 * (1 - p0) / 200)</code>`,
      String.raw`<code class="inline-code">(p_hat - p0) / np.sqrt(p_hat * (1 - p_hat) / 200)</code>`,
      String.raw`<code class="inline-code">(p0 - p_hat) / np.sqrt(p0 * (1 - p0) / 200)</code>`,
      String.raw`<code class="inline-code">(p_hat - p0) / (p0 * (1 - p0))</code>`
    ]
  },
  m35: {
    question: String.raw`Cho <code class="inline-code">T</code> là thống kê kiểm định $t$ một mẫu (dương) với <code class="inline-code">dfree = n - 1</code>. Lệnh nào tính đúng giá trị $p$ cho đối thuyết <strong>một phía</strong> $H_A: \mu > \mu_0$?`,
    options: [
      String.raw`<code class="inline-code">t.sf(T, dfree)</code>`,
      String.raw`<code class="inline-code">2 * t.sf(T, dfree)</code>`,
      String.raw`<code class="inline-code">t.cdf(T, dfree)</code>`,
      String.raw`<code class="inline-code">norm.sf(T) / dfree</code>`
    ]
  },
  m37: {
    question: String.raw`Nếu tác động nhân quả trung bình <strong>$\text{ATE}$ dương</strong> ($+5$ điểm), kết luận nào sau đây vẫn có thể xảy ra?`,
    options: [
      String.raw`Một số cá thể trong tổng thể vẫn chịu tác động âm`,
      String.raw`Mọi cá thể đều cải thiện đúng bằng $+5$ điểm`,
      String.raw`Chênh lệch quan sát thô luôn đúng bằng $\text{ATE}$`,
      String.raw`Không có cá thể nào bị giảm điểm`
    ]
  },
  m41: {
    question: String.raw`Cho <code class="inline-code">y</code> là mảng giá trị thật và <code class="inline-code">pred</code> là mảng giá trị dự đoán. Biểu thức sau tính đại lượng nào?<pre class="code-block">1 - ((y - pred)**2).sum() / ((y - y.mean())**2).sum()</pre>`,
    options: [
      String.raw`Hệ số xác định $R^2$ so với dự đoán hằng bằng trung bình của $y$`,
      String.raw`Sai số chuẩn phần dư $\text{RSE}$`,
      String.raw`Tỷ lệ điểm dự đoán chính xác tuyệt đối`,
      String.raw`Hệ số tương quan Pearson $r$ giữa $y$ và $\text{pred}$`
    ]
  },
  m42: {
    question: String.raw`Hai mô hình hồi quy tuyến tính đơn trên hai bộ dữ liệu khác nhau có <strong>cùng $R^2 = 0{,}80$</strong>. Điều này có bảo đảm hai mô hình có cùng sai số chuẩn phần dư ($\text{RSE}$) không?`,
    options: [
      String.raw`Không, vì $R^2$ đo tỷ phần biến thiên, còn $\text{RSE}$ phụ thuộc quy mô sai số ($\text{RSS}$) và bậc tự do ($n - 2$)`,
      String.raw`Có, vì cả hai đều là hồi quy tuyến tính đơn`,
      String.raw`Có, nếu hai biến kết quả dùng cùng đơn vị đo`,
      String.raw`Có, miễn là hai mẫu có cùng trung bình`
    ]
  },
  m44: {
    question: String.raw`Mô hình hồi quy logistic cho log-odds bằng $-4 + 0{,}08x$. Hệ số <strong>$0{,}08$</strong> được diễn giải đúng như thế nào?`,
    options: [
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, log-odds tăng $0{,}08$ và odds được nhân với $\exp(0{,}08)$`,
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, xác suất tăng thêm đúng $8$ điểm phần trăm`,
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, odds tăng thêm đúng $0{,}08$`,
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, xác suất được nhân với $0{,}08$`
    ]
  },
  m57: {
    question: String.raw`Trong nghịch lý De Méré, trò 1 gieo $1$ xúc xắc $4$ lần (thắng nếu có ít nhất một mặt $6$), trò 2 gieo $2$ xúc xắc $24$ lần (thắng nếu có ít nhất một cặp $(6, 6)$). Xác suất thắng lý thuyết của hai trò lần lượt là gì?`,
    options: [
      String.raw`$1 - \left(\frac{5}{6}\right)^4 \approx 0{,}518$ và $1 - \left(\frac{35}{36}\right)^{24} \approx 0{,}491$`,
      String.raw`$\frac{4}{6}$ và $\frac{24}{36}$ (đều bằng $0{,}667$)`,
      String.raw`Cả hai đều đúng bằng $0{,}5$`,
      String.raw`$1 - \left(\frac{1}{6}\right)^4$ và $1 - \left(\frac{1}{36}\right)^{24}$`
    ]
  },
  m60: {
    question: String.raw`Số cuộc gọi trong một giờ $X \sim \text{Poisson}(3)$. Biểu thức sau tính xác suất nào?<pre class="code-block">poisson.pmf(2, 3) / (1 - poisson.cdf(1, 3))</pre>`,
    options: [
      String.raw`$P(X = 2 \mid X \ge 2)$ (đúng $2$ khi biết có ít nhất $2$ cuộc gọi)`,
      String.raw`$P(X = 2 \mid X \ge 1)$ (đúng $2$ khi biết có ít nhất $1$ cuộc gọi)`,
      String.raw`$P(X = 2)$ (đúng $2$ cuộc gọi vô điều kiện)`,
      String.raw`$P(X \ge 2 \mid X = 1)$ (ít nhất $2$ khi biết có đúng $1$)`
    ]
  },
  m61: {
    question: String.raw`Cho $v$ là phương sai chung của mỗi phép đo và $n$ là số phép đo độc lập cùng phân phối. Biểu thức nào cho cận trên Chebyshev (chặn trên bởi $1$) của xác suất trung bình mẫu lệch khỏi kỳ vọng ít nhất $h > 0$?`,
    options: [
      String.raw`<code class="inline-code">min(1, v / (n * h**2))</code>`,
      String.raw`<code class="inline-code">min(1, v / h**2)</code>`,
      String.raw`<code class="inline-code">min(1, v * h**2 / n)</code>`,
      String.raw`<code class="inline-code">min(1, v / (n**2 * h**2))</code>`
    ]
  },
  m62: {
    question: String.raw`Dây chuyền A có thời gian xử lý phân phối đều trên $[8, 12]$; dây chuyền B có phân phối chuẩn $\mathcal{N}(10,\ 1^2)$. Lệnh <code class="inline-code">norm.cdf(11, loc=10, scale=1) - norm.cdf(9, loc=10, scale=1)</code> tính xác suất nào?`,
    options: [
      String.raw`Thời gian xử lý của dây chuyền B nằm trong $[9, 11]$`,
      String.raw`Thời gian xử lý của dây chuyền A nằm trong $[9, 11]$`,
      String.raw`Thời gian xử lý của dây chuyền B vượt quá $11$`,
      String.raw`Thời gian xử lý của dây chuyền B nhỏ hơn $9$`
    ]
  },
  m63: {
    question: String.raw`Thời gian chờ giữa hai yêu cầu có phân phối mũ với kỳ vọng $E(X) = 2$ phút (tốc độ $\lambda = 0{,}5$ mỗi phút). Trong SciPy, lệnh nào tính đúng xác suất chờ lâu hơn $3$ phút?`,
    options: [
      String.raw`<code class="inline-code">stats.expon.sf(3, scale=2)</code>`,
      String.raw`<code class="inline-code">stats.expon.sf(3, scale=0.5)</code>`,
      String.raw`<code class="inline-code">stats.expon.cdf(3, scale=2)</code>`,
      String.raw`<code class="inline-code">stats.expon.pdf(3, scale=2)</code>`
    ]
  },
  m70: {
    question: String.raw`Trong kiểm định một phía $H_0: p = 0{,}60$ với $H_A: p > 0{,}60$, nếu không bác bỏ được $H_0$ ở mức ý nghĩa $5\%$ thì kết luận nào phù hợp nhất?`,
    options: [
      String.raw`Bằng chứng chưa đủ để kết luận tỷ lệ vượt $60\%$`,
      String.raw`Tỷ lệ thật chắc chắn nhỏ hơn $60\%$`,
      String.raw`Tỷ lệ thật chắc chắn đúng bằng $60\%$`,
      String.raw`Xác suất $H_0$ đúng là $95\%$`
    ]
  },
  m78: {
    question: String.raw`Cho hai mảng <code class="inline-code">n = np.array([32, 12])</code>, <code class="inline-code">rss = np.array([120, 90])</code> và <code class="inline-code">nu = n - 2</code> của hai mô hình hồi quy tuyến tính đơn có hệ số chặn. Biểu thức nào tính đúng $\text{RSE}$ theo thứ tự A, B?`,
    options: [
      String.raw`<code class="inline-code">np.sqrt(rss / nu)</code>`,
      String.raw`<code class="inline-code">np.sqrt(rss / n)</code>`,
      String.raw`<code class="inline-code">rss / nu</code>`,
      String.raw`<code class="inline-code">1 - rss / nu</code>`
    ]
  },
  m79: {
    question: String.raw`Trong hồi quy logistic, với log-odds $\eta = -4 + 0{,}08x$, biểu thức NumPy nào tính đúng xác suất dự đoán hoàn tất tác vụ?`,
    options: [
      String.raw`<code class="inline-code">1 / (1 + np.exp(-eta))</code>`,
      String.raw`<code class="inline-code">1 / (1 + np.exp(eta))</code>`,
      String.raw`<code class="inline-code">np.log(eta)</code>`,
      String.raw`<code class="inline-code">np.exp(eta)</code>`
    ]
  },

  // ======================= PHẦN II: TỰ LUẬN =======================
  e01: {
    title: String.raw`Xây dựng đường hồi quy bình phương tối thiểu và tính $\text{SSE}$`,
    prompt: String.raw`Cho $5$ cặp số liệu $(x, y)$:
<table class="data-table">
  <tr><th>$x$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr>
  <tr><th>$y$</th><td>$2$</td><td>$3$</td><td>$5$</td><td>$4$</td><td>$6$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Tính trung bình $\bar{x},\ \bar{y}$, các tổng $S_{xx},\ S_{xy}$ và lập phương trình đường hồi quy $\hat{y} = b_0 + b_1 x$.</li>
  <li>Tính giá trị dự đoán và phần dư $e_i = y_i - \hat{y}_i$ tại $x = 3$ và $x = 4$.</li>
  <li>Tính tổng bình phương phần dư ($\text{SSE}$) của đường hồi quy vừa lập và so sánh với đường thẳng $y = x + 1$.</li>
</ol>`
  },
  e02: {
    title: String.raw`Đánh giá ngoại lai theo quy tắc $1{,}5\cdot\text{IQR}$ và tìm giá trị ngưỡng`,
    prompt: String.raw`Thời gian xử lý (giây) đã sắp xếp của $10$ lượt là: <strong>$4,\ 5,\ 5,\ 6,\ 6,\ 7,\ 7,\ 8,\ 8,\ 9$</strong>. Sau kiểm tra, giá trị cuối được sửa thành <strong>$30$</strong>.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Tính trung bình, trung vị, $Q_1,\ Q_3$ và $\text{IQR}$ trước và sau khi sửa (tứ phân vị là trung vị của hai nửa mẫu).</li>
  <li>Tính hàng rào trên $Q_3 + 1{,}5\cdot\text{IQR}$ và xác định giá trị cuối có phải ngoại lai trước và sau khi sửa không.</li>
  <li>Thay giá trị $9$ ban đầu bằng $k \ge 9$ (giữ nguyên $9$ giá trị đầu). Tìm $k$ nhỏ nhất để trung bình của $10$ giá trị đạt ít nhất $8$ giây.</li>
</ol>`
  },
  e03: {
    title: String.raw`Công thức Bayes trong sàng lọc và CLT cho tổng lợi nhuận`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Trong một quần thể, $10\%$ người có tình trạng bệnh. Xét nghiệm dương tính ở $96\%$ người bệnh và $8\%$ người không bệnh. Tính xác suất một người thực sự có bệnh khi biết xét nghiệm dương tính.</li>
  <li>Mỗi điện thoại tốt lãi $1$ triệu đồng, máy lỗi lỗ $2$ triệu đồng. Xác suất lỗi là $0{,}1$ và các máy độc lập. Gọi $X$ là lợi nhuận $1$ máy. Tính $E(X)$ và $\text{Var}(X)$.</li>
  <li>Gọi $S$ là tổng lợi nhuận của $100$ máy độc lập. Dùng CLT (cho $\Phi(-1) = 0{,}1587$) xấp xỉ xác suất $P(S < 61)$.</li>
</ol>`
  },
  e04: {
    title: String.raw`Hàm mật độ xác suất, trung vị và Bất đẳng thức Chebyshev`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Biến ngẫu nhiên liên tục $X$ có mật độ $f(x) = cx$ trên $[0, 2]$ và bằng $0$ ngoài $[0, 2]$. Tìm $c$, viết hàm phân phối tích lũy $F(x)$ trên toàn trục số, tính $E(X)$ và trung vị của $X$.</li>
  <li>Một thiết bị ghi thời gian xử lý $Y$ nhận hai giá trị $3\text{ ms}$ hoặc $5\text{ ms}$ với xác suất bằng nhau $\frac{1}{2}$. Gọi $M_n$ là trung bình của $n$ phép đo độc lập. Dùng bất đẳng thức Chebyshev tìm số phép đo $n$ nhỏ nhất để cận trên của $P\!\left(|M_n - 4| \ge \frac{1}{2}\right)$ không vượt quá $\frac{1}{100}$.</li>
</ol>`
  },
  e05: {
    title: String.raw`Khoảng tin cậy $t$ và kiểm định một trung bình tổng thể`,
    prompt: String.raw`Dây chuyền đặt mục tiêu thời gian xử lý trung bình không vượt quá $50$ giây. Lấy mẫu ngẫu nhiên $n = 25$ lượt độc lập từ tổng thể chuẩn thu được $\bar{x} = 52$ giây, độ lệch chuẩn mẫu $s = 5$ giây. Cho $t_{0{,}05;\,24} = 1{,}711$ và $t_{0{,}025;\,24} = 2{,}064$.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Lập khoảng tin cậy hai phía $95\%$ cho thời gian xử lý trung bình tổng thể $\mu$.</li>
  <li>Kiểm định ở mức ý nghĩa $5\%$ xem thời gian trung bình có <strong>vượt quá $50$ giây</strong> hay không (viết $H_0,\ H_A$, tính $t$, ra quyết định và kết luận).</li>
  <li>Nếu từ đầu câu hỏi là thời gian trung bình có <strong>khác $50$ giây</strong> hay không (kiểm định hai phía ở mức $5\%$), quyết định có thay đổi không?</li>
</ol>`
  },
  e06: {
    title: String.raw`So sánh hai ngưỡng báo động theo tổn thất kỳ vọng`,
    prompt: String.raw`Hai ngưỡng báo động có đặc tính sau ($H_0$: dây chuyền bình thường):
<table class="data-table">
  <tr><th>Ngưỡng</th><th>Báo động khi bình thường</th><th>Báo động khi lỗi mức vừa</th></tr>
  <tr><td>A</td><td>$5\%$</td><td>$80\%$</td></tr>
  <tr><td>B</td><td>$10\%$</td><td>$92\%$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Xác định xác suất sai lầm loại I ($\alpha$), sai lầm loại II ($\beta$) và lực kiểm định của từng ngưỡng.</li>
  <li>Trong $1000$ ca gồm $900$ ca bình thường và $100$ ca lỗi mức vừa, tính số báo động giả ($\text{FP}$) và số bỏ sót ($\text{FN}$) kỳ vọng ở mỗi ngưỡng.</li>
  <li>Mỗi báo động giả tốn $1$ đơn vị, mỗi ca bỏ sót tốn $10$ đơn vị. Tính tổn thất kỳ vọng của mỗi ngưỡng và chọn ngưỡng tốt hơn. Nếu chi phí bỏ sót giảm còn $2$ đơn vị thì chọn ngưỡng nào?</li>
</ol>`
  },
  e07: {
    title: String.raw`Tính tác động cá thể, $\text{ATE},\ \text{ATT},\ \text{ATC}$ và so sánh chênh lệch quan sát`,
    prompt: String.raw`Bảng giả định cho biết cả hai điểm tiềm năng dưới phương pháp mới $Y(1)$ và cũ $Y(0)$; $Z = 1$ là gán phương pháp mới:
<table class="data-table">
  <tr><th>Sinh viên</th><th>$Y(1)$</th><th>$Y(0)$</th><th>$Z$</th></tr>
  <tr><td>A</td><td>$80$</td><td>$70$</td><td>$1$</td></tr>
  <tr><td>B</td><td>$76$</td><td>$72$</td><td>$0$</td></tr>
  <tr><td>C</td><td>$68$</td><td>$70$</td><td>$1$</td></tr>
  <tr><td>D</td><td>$84$</td><td>$76$</td><td>$0$</td></tr>
  <tr><td>E</td><td>$78$</td><td>$72$</td><td>$1$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Xác định điểm quan sát và điểm phản thực của từng sinh viên.</li>
  <li>Tính tác động cá thể $\tau_i$, $\text{ATE}$, $\text{ATT}$ và $\text{ATC}$. Kiểm tra quan hệ $\text{ATE} = P(Z=1)\cdot\text{ATT} + P(Z=0)\cdot\text{ATC}$.</li>
  <li>Tính chênh lệch điểm quan sát trung bình (mới trừ cũ) và so sánh với $\text{ATE}$.</li>
</ol>`
  },
  e08: {
    title: String.raw`Chuẩn hóa theo tầng và so sánh $\text{RR},\ \text{OR}$ trong nghiên cứu quan sát`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Kết quả hồi phục theo nhóm tuổi: Dưới $50$ tuổi (Mới: $\frac{72}{80}$; Cũ: $\frac{171}{190}$); Từ $50$ trở lên (Mới: $\frac{40}{120}$; Cũ: $\frac{22}{60}$). Tính tỷ lệ hồi phục thô của mỗi nhóm và chênh lệch (Mới $-$ Cũ). Sau đó tính chênh lệch đã chuẩn hóa theo cơ cấu $60\%$ dưới $50$ tuổi và $40\%$ từ $50$ trở lên.</li>
  <li>Nghiên cứu I theo dõi $100$ người phơi nhiễm bụi ($20$ mắc mới) và $200$ người không phơi nhiễm ($20$ mắc mới). Gọi tên thiết kế nghiên cứu, tính hiệu nguy cơ ($\text{RD}$), tỷ số nguy cơ ($\text{RR}$) và tỷ số odds ($\text{OR}$).</li>
</ol>`
  },
  e09: {
    title: String.raw`Tính log-odds, odds, xác suất và tìm ngưỡng phân loại`,
    prompt: String.raw`Mô hình hồi quy logistic cho log-odds của biến cố hoàn tất tác vụ là <strong>$-4 + 0{,}08x$</strong>, với $x$ là điểm kỹ năng. Cho biết $e^{0{,}8} \approx 2{,}23$ và $\ln(3) \approx 1{,}10$.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Tính log-odds, odds và xác suất hoàn tất $\hat{p}$ tại $x = 40$, $x = 50$ và $x = 60$.</li>
  <li>Tính tỷ số odds sau/trước cho mỗi bước tăng $10$ điểm ($40 \to 50$ và $50 \to 60$). Tỷ số này có giữ nguyên không?</li>
  <li>Nếu hệ thống chỉ gán nhãn hoàn tất khi $\hat{p} \ge 0{,}75$, tìm điểm nguyên $x$ nhỏ nhất đáp ứng ngưỡng.</li>
</ol>`
  },
  e10: {
    title: String.raw`Đánh giá mô hình hồi quy ($R^2$, $\text{RSE}$) và phân loại theo chi phí`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Hai mô hình hồi quy đơn có hệ số chặn khớp trên hai mẫu: Mẫu A ($n = 32,\ \text{RSS} = 120,\ \text{TSS} = 600$); Mẫu B ($n = 12,\ \text{RSS} = 90,\ \text{TSS} = 450$), đơn vị thời gian là giây. Tính $R^2$ và $\text{RSE}$ cho từng mẫu (ghi rõ đơn vị) rồi giải thích vì sao cùng $R^2$ nhưng $\text{RSE}$ khác nhau.</li>
  <li>Đánh giá $8$ giao dịch với xác suất dự đoán: $[0{,}12;\ 0{,}33;\ 0{,}45;\ 0{,}52;\ 0{,}60;\ 0{,}71;\ 0{,}28;\ 0{,}88]$ và nhãn thật tương ứng: $[0, 0, 1, 0, 1, 1, 1, 1]$. Gán nhãn $1$ khi xác suất $\ge$ ngưỡng. Với ngưỡng $0{,}5$ và ngưỡng $0{,}4$, tính Precision, Recall và tổng tổn thất biết mỗi $\text{FP}$ tốn $2$ đơn vị, mỗi $\text{FN}$ tốn $10$ đơn vị.</li>
</ol>`
  },
  e11: {
    title: String.raw`Khôi phục bảng tần số và so sánh tỷ lệ gian lận theo vùng`,
    prompt: String.raw`Bảng thống kê giao dịch ghi số vụ gian lận trên tổng số giao dịch:
<table class="data-table">
  <tr><th>Phạm vi</th><th>Điện thoại</th><th>Máy tính</th></tr>
  <tr><td>Toàn bộ</td><td>$24 / 800$</td><td>$4 / 400$</td></tr>
  <tr><td>Miền Bắc</td><td>$2 / 200$</td><td>$2 / 100$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Khôi phục số vụ gian lận và tổng giao dịch <strong>ngoài miền Bắc</strong> cho từng thiết bị.</li>
  <li>Tính tỷ lệ gian lận của từng thiết bị trong miền Bắc, ngoài miền Bắc và toàn bộ dữ liệu. Chỉ ra phạm vi nào có hướng so sánh ngược lại.</li>
  <li>Giải thích ngắn gọn vì sao lọc bỏ toàn bộ giao dịch hợp lệ trước khi nhóm làm mất khả năng tính tỷ lệ gian lận.</li>
</ol>`
  },
  e12: {
    title: String.raw`Xác suất có điều kiện của Poisson và so sánh có/không hoàn lại`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Số cuộc gọi trong một giờ $X \sim \text{Poisson}(3)$. Tính $P(X = 2)$, $P(X \ge 2)$, $P(X = 2 \mid X \ge 1)$ và $P(X = 2 \mid X \ge 2)$ (giữ dạng chứa $e^{-3}$). So sánh hai xác suất có điều kiện.</li>
  <li>Một lô có $40$ sản phẩm gồm $6$ lỗi. Kiểm tra $5$ lượt. Nêu phân phối và viết biểu thức tính $P(X = 1)$ cho hai quy trình: có hoàn lại và không hoàn lại.</li>
</ol>`
  },
  e13: {
    title: String.raw`Phân phối bootstrap chính xác và kiểm định đồng xu bằng $p$-value`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Mẫu gồm $3$ sinh viên độc lập: $(1,\ 1,\ 4)$ giờ tự học. Gọi $K$ là số lần rút trúng vị trí mang giá trị $4$ trong một mẫu bootstrap cỡ $3$. Lập bảng giá trị $K$, trung bình mẫu bootstrap và xác suất tương ứng; kiểm tra kỳ vọng trung bình bootstrap bằng trung bình mẫu gốc.</li>
  <li>Kiểm định đồng xu cân đối $H_0: p = \frac{1}{2}$ sau $20$ lần tung được $16$ mặt ngửa. Biết số dãy cho $16, 17, 18, 19, 20$ mặt ngửa là $4845,\ 1140,\ 190,\ 20,\ 1$ trên tổng $2^{20} = 1\,048\,576$. Tính giá trị $p$ một phía ($H_A: p > \frac{1}{2}$) và hai phía ($H_A: p \neq \frac{1}{2}$), rồi kết luận ở mức $\alpha = 0{,}01$.</li>
</ol>`
  },
  e14: {
    title: String.raw`So sánh và kiểm định $z$ hai tỷ lệ chuyển đổi trong thí nghiệm A/B`,
    prompt: String.raw`Một thử nghiệm A/B gán ngẫu nhiên độc lập $1200$ người dùng vào mỗi giao diện: Giao diện A có $90$ người hoàn tất; Giao diện B có $126$ người hoàn tất. Cho $\sqrt{0{,}0001365} \approx 0{,}01168$.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Tính tỷ lệ hoàn tất từng giao diện, chênh lệch tuyệt đối ($\text{B} - \text{A}$) theo điểm $\%$ và mức tăng tương đối so với A.</li>
  <li>Viết $H_0,\ H_A$ hai phía và tính tỷ lệ hoàn tất gộp dưới $H_0$. Kiểm tra điều kiện xấp xỉ chuẩn ($np,\ n(1-p) \ge 10$).</li>
  <li>Tính sai số chuẩn gộp, thống kê $z$ và kết luận ở mức ý nghĩa $5\%$ (ngưỡng $1{,}96$).</li>
</ol>`
  },
  e15: {
    title: String.raw`So sánh mô hình bằng $\text{RSS},\ R^2$ và nhận diện quá khớp qua RMSE ngoài mẫu`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Trên $5$ quan sát có khối lượng thật (kg): $[3,\ 5,\ 4,\ 6,\ 7]$, Mô hình A dự đoán $[2{,}6;\ 5{,}4;\ 4{,}3;\ 5{,}5;\ 7{,}2]$ và Mô hình B dự đoán $[4,\ 5,\ 5,\ 5,\ 6]$. Tính $\text{RSS}$ của mỗi mô hình, $\text{TSS}$ và $R^2$ tương ứng.</li>
  <li>Bảng RMSE (giây) các mô hình đa thức trên tập huấn luyện và tập ngoài mẫu ($100$ quan sát): Bậc $1$ ($0{,}80 / 0{,}84$), Bậc $2$ ($0{,}41 / 0{,}47$), Bậc $4$ ($0{,}22 / 0{,}25$), Bậc $8$ ($0{,}09 / 1{,}90$), Bậc $12$ ($0{,}02 / 9{,}70$). Xác định bước tăng bậc đầu tiên biểu hiện quá khớp và tính $\text{RSS}$ ngoài mẫu của bậc $4$ và bậc $8$.</li>
</ol>`
  }
};
