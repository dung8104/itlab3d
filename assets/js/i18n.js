'use strict';
/* Device Lab | Bilingual i18n (English / Vietnamese) | MIT License */
(function (root) {
  const STORAGE_KEY = 'devicelab-lang';

  const REGIONS_VI = {
    'Singapore': 'Singapore',
    'the United Kingdom': 'Vương quốc Anh',
    'Germany': 'Đức',
    'the United States': 'Hoa Kỳ',
    'Japan': 'Nhật Bản',
  };

  const CONN_ITEMS_VI = {
    'rear camera flex': 'Cáp mềm camera sau',
    'front camera flex': 'Cáp mềm camera trước',
    'charging port flex': 'Cáp mềm cổng sạc',
    'LCD flex': 'Cáp mềm màn hình LCD',
    'digitizer flex': 'Cáp mềm cảm ứng (digitizer)',
    'battery connector': 'Đầu nối pin',
    'display flex': 'Cáp mềm màn hình',
    'touch flex': 'Cáp mềm cảm ứng',
  };

  const DICT_VI = {
    // Page titles
    'Device Lab: Free 3D PC Building Simulator': 'Device Lab: Mô phỏng Lắp ráp PC 3D Miễn phí',
    'Laptop Lab: Free 3D Laptop Assembly Simulator': 'Laptop Lab: Mô phỏng Lắp ráp Laptop 3D Miễn phí',
    'Phone Lab: Free 3D Smartphone Repair Simulator': 'Phone Lab: Mô phỏng Sửa chữa Điện thoại 3D Miễn phí',
    'Tablet Lab: Free 3D Tablet Repair Simulator': 'Tablet Lab: Mô phỏng Sửa chữa Máy tính bảng 3D Miễn phí',
    'Device Lab 2D: Offline PC Building Simulator': 'Device Lab 2D: Mô phỏng Lắp ráp PC Ngoại tuyến',

    // Header & chrome
    'PART': 'PHẦN',
    'STEP': 'BƯỚC',
    'TIME': 'THỜI GIAN',
    'MISTAKES': 'LỖI',
    'SCORE': 'ĐIỂM',
    '⚡ Grounded': '⚡ Đã nối đất',
    '⚡ Not grounded': '⚡ Chưa nối đất',
    ' Hint': ' Gợi ý',
    ' Laptop': ' Laptop',
    ' Desktop PC': ' Máy tính bàn',
    '2D<span class="bt"> version</span>': '<span class="bt">Bản </span>2D',
    '3D<span class="bt"> version</span>': '<span class="bt">Bản </span>3D',
    ' Guide': ' Hướng dẫn',
    ' About': ' Giới thiệu',
    ' Restart': ' Làm lại',
    ' Step view': ' Góc nhìn bước',
    'Parts & tools': 'Linh kiện & công cụ',
    'Lab procedure': 'Quy trình thực hành',
    'Highlight where to go (H)': 'Đánh dấu vị trí cần thao tác (H)',
    'Assemble a laptop next': 'Thực hành lắp ráp laptop',
    'Build a desktop PC instead': 'Chuyển sang lắp ráp PC bàn',
    'Assemble a laptop instead': 'Chuyển sang lắp ráp laptop',
    'Repair a phone': 'Thực hành sửa điện thoại',
    'Try the phone lab': 'Thử bài thực hành điện thoại',
    'Repair a tablet': 'Thực hành sửa máy tính bảng',
    'Try the tablet lab': 'Thử bài thực hành máy tính bảng',
    'Step-by-step written guide': 'Hướng dẫn chi tiết bằng văn bản',
    'About, license & disclaimer': 'Giới thiệu, giấy phép & lưu ý',
    'Return the camera to this step (V)': 'Đưa camera về góc nhìn của bước này (V)',
    'Switch language (English / Tiếng Việt)': 'Chuyển ngôn ngữ (English / Tiếng Việt)',
    '🖱 Drag empty space to orbit · right-drag to pan · scroll to zoom': '🖱 Kéo khoảng trống để xoay · chuột phải để di chuyển · cuộn để phóng to/thu nhỏ',
    '☝ Drag to orbit · pinch to zoom · two fingers to pan': '☝ Kéo để xoay · chụm 2 ngón để thu phóng · 2 ngón để di chuyển',
    'Nothing to drag for this step. Follow the instruction on the right.': 'Không có linh kiện cần kéo ở bước này. Hãy làm theo hướng dẫn ở bên phải.',
    'Nothing to drag for this step. Follow the instruction on the right, and drag the motherboard itself from the mat into the case.': 'Không có linh kiện trong khay ở bước này. Hãy làm theo hướng dẫn bên phải và kéo trực tiếp bo mạch chủ từ tấm chống tĩnh điện vào thùng máy.',
    'Nothing to drag for this step. Follow the instruction on the right and drag the motherboard itself.': 'Không có linh kiện trong khay ở bước này. Hãy làm theo hướng dẫn bên phải và kéo trực tiếp bo mạch chủ.',
    '💡 Hint used (−25 points)': '💡 Đã dùng gợi ý (−25 điểm)',
    'Zoomed in — click the port again to connect.': 'Đã phóng to — nhấp lại vào cổng để kết nối.',
    'Zoomed in — click the connector again to attach.': 'Đã phóng to — nhấp lại vào đầu nối để gắn.',

    // Ranks & Results & Finish Card
    '🏅 Master Technician': '🏅 Kỹ thuật viên Bậc thầy',
    '🎖 Certified Technician': '🎖 Kỹ thuật viên Chứng chỉ',
    '🔧 Apprentice Technician': '🔧 Kỹ thuật viên Tập sự',
    '🧯 Needs Supervision': '🧯 Cần hướng dẫn thêm',
    'Score': 'Điểm',
    'Mistakes': 'Số lỗi',
    'Hints': 'Gợi ý',
    'Time': 'Thời gian',
    'Build another': 'Lắp lại từ đầu',
    'Admire the build': 'Xem thành phẩm',
    '💻 Now build a laptop': '💻 Thử lắp laptop tiếp',
    '🖥 Build a desktop PC': '🖥 Lắp máy tính để bàn',
    '📲 Now fix a tablet': '📲 Thử sửa máy tính bảng',
    '📱 Now fix a phone': '📱 Thử sửa điện thoại',
    'Close': 'Đóng',
    'POST COMPLETE · LAB FINISHED': 'HOÀN TẤT POST · XONG BÀI THỰC HÀNH',
    'The PC powered on and completed <b>POST</b> on the 27" monitor.': 'Máy tính đã khởi động nguồn và hoàn tất kiểm tra <b>POST</b> trên màn hình 27".',
    '🔍 Zoom to POST screen': '🔍 Phóng to màn hình POST',
    '🖥 Computer desk view': '🖥 Góc nhìn bàn máy tính',
    '📋 View full summary': '📋 Xem bảng tổng kết',

    // Start & About modals (all 5 pages)
    '🛠 <b>Device Lab</b> · PC Assembly 3D': '🛠 <b>Device Lab</b> · Lắp ráp PC 3D',
    '🛠 <b>Device Lab</b> · PC Assembly 2D': '🛠 <b>Device Lab</b> · Lắp ráp PC 2D',
    '💻 <b>Laptop Lab</b> Assembly 3D': '💻 <b>Laptop Lab</b> · Lắp ráp Laptop 3D',
    '📱 <b>Phone Lab</b> Repair 3D': '📱 <b>Phone Lab</b> · Sửa Điện thoại 3D',
    '📲 <b>Tablet Lab</b> Repair 3D': '📲 <b>Tablet Lab</b> · Sửa Máy tính bảng 3D',
    'A free <b>3D PC building simulator</b>. Assemble a desktop PC on a virtual workbench, following a standard 7-part PC assembly lab procedure, and learn why each mistake matters before you touch real hardware.': 'Trình <b>mô phỏng lắp ráp PC 3D</b> miễn phí. Thực hành lắp ráp máy tính để bàn trên bàn kỹ thuật ảo theo quy trình chuẩn 7 phần và hiểu rõ tác hại của từng lỗi trước khi thao tác trên phần cứng thật.',
    'Assemble a desktop PC from a bare case, following a standard 7-part PC assembly lab procedure.': 'Thực hành lắp ráp một máy tính để bàn từ vỏ máy trống theo quy trình thực hành chuẩn gồm 7 phần.',
    'A free <b>3D laptop assembly simulator</b> for practising laptop repair. Assemble a laptop in 7 parts: the system board and ribbon cables, cooling, SO-DIMM memory, M.2 SSD and Wi-Fi, speakers and battery. Then close it up and power it on.': 'Trình <b>mô phỏng lắp ráp laptop 3D</b> miễn phí để luyện tập sửa chữa laptop. Lắp ráp laptop qua 7 phần: bo mạch hệ thống và cáp bẹ, tản nhiệt, RAM SO-DIMM, SSD M.2 và Wi-Fi, loa và pin, sau đó đóng vỏ và bật nguồn.',
    'A free <b>3D smartphone repair simulator</b>. Assemble a phone in 6 parts: the logic board and cameras, charging port, speaker and vibration motor, battery, display and SIM tray. Then power it on and run the self-test.': 'Trình <b>mô phỏng sửa chữa điện thoại 3D</b> miễn phí. Lắp ráp điện thoại qua 6 phần: bo mạch chủ và camera, cổng sạc, loa và mô-tơ rung, pin, màn hình và khay SIM, sau đó bật nguồn và tự kiểm tra.',
    'A free <b>3D tablet repair simulator</b>. Assemble a tablet in 6 parts: the logic board and cameras, charging port and speakers, battery, LCD panel and front glass (digitizer). Then power it on and run the self-test.': 'Trình <b>mô phỏng sửa chữa máy tính bảng 3D</b> miễn phí. Lắp ráp máy tính bảng qua 6 phần: bo mạch chủ và camera, cổng sạc và loa, pin, tấm nền LCD và kính cảm ứng (digitizer), sau đó bật nguồn và tự kiểm tra.',
    '<b>Drag</b> parts and cables from the parts tray onto the 3D bench. Valid drop spots light up as you hover.': '<b>Kéo</b> linh kiện và dây cáp từ khay linh kiện vào bàn thực hành 3D. Vị trí hợp lệ sẽ phát sáng khi di chuột qua.',
    '<b>Drag</b> parts and cables from the parts tray onto the bench.': '<b>Kéo</b> linh kiện và dây cáp từ khay linh kiện vào bàn thực hành.',
    '<b>Click / tap</b> screws, levers, covers and switches when a step asks.': '<b>Nhấp / chạm</b> vào ốc vít, cần gạt, nắp che và công tắc khi bước hướng dẫn yêu cầu.',
    '<b>Click / tap</b> screws, latches and modules when a step asks.': '<b>Nhấp / chạm</b> vào ốc vít, lẫy khóa và linh kiện khi bước hướng dẫn yêu cầu.',
    '<b>Click / tap</b> screws, the display and the power button when a step asks.': '<b>Nhấp / chạm</b> vào ốc vít, màn hình và nút nguồn khi bước hướng dẫn yêu cầu.',
    '<b>Click / tap</b> the front glass to close it once everything is connected.': '<b>Nhấp / chạm</b> vào mặt kính trước để đóng lại sau khi đã kết nối đầy đủ.',
    '<b>Click / tap a part in the tray</b> to rotate or flip it. Pin 1, RAM notches and LED polarity matter.': '<b>Nhấp / chạm linh kiện trong khay</b> để xoay hoặc lật. Chân số 1 (Pin 1), rãnh RAM và cực tính đèn LED đều rất quan trọng.',
    '<b>Click / tap a part in the tray</b> to flip it. Ribbon contacts and SO-DIMM notches matter.': '<b>Nhấp / chạm linh kiện trong khay</b> để lật. Mặt tiếp xúc cáp bẹ và rãnh RAM SO-DIMM phải đúng chiều.',
    '<b>Click / tap a part in the tray</b> to flip it. The SIM tray only fits one way.': '<b>Nhấp / chạm linh kiện trong khay</b> để lật. Khay SIM chỉ lắp vừa theo một chiều duy nhất.',
    'The camera moves to each step automatically. Drag empty space to look around, and press <b>V</b> to snap back.': 'Camera tự động di chuyển tới từng bước. Kéo khoảng trống để xoay góc nhìn và nhấn <b>V</b> để quay về góc nhìn mặc định.',
    'Doing steps out of order or making a real-world mistake costs points.': 'Thực hiện sai thứ tự hoặc mắc lỗi kỹ thuật thực tế sẽ bị trừ điểm.',
    'Laptop traps to watch for: ZIF latches, heat-sink screw order, M-key vs E-key slots, MAIN/AUX antennas, the battery going in last, and which USB-C port charges.': 'Những điểm dễ sai trên laptop: lẫy ZIF, thứ tự siết ốc tản nhiệt, khe M-key và E-key, dây ăng-ten MAIN/AUX, lắp pin cuối cùng và chọn đúng cổng sạc USB-C.',
    'Phone traps to watch for: press-fit connectors on the wrong socket, the battery going in last, a long screw in a short hole, and the display adhesive.': 'Những điểm dễ sai trên điện thoại: cắm nhầm socket cáp ép, kết nối pin cuối cùng, lắp nhầm ốc dài vào lỗ ngắn và keo dán màn hình.',
    'Tablet traps to watch for: LCD and digitizer connectors, the battery going in last, a long screw in a short hole, and the front-glass adhesive.': 'Những điểm dễ sai trên máy tính bảng: đầu nối LCD và cảm ứng, kết nối pin cuối cùng, lắp nhầm ốc dài vào lỗ ngắn và keo dán mặt kính.',
    'Questions & step-by-step guide': 'Câu hỏi thường gặp & hướng dẫn chi tiết',
    'Is this PC building simulator free?': 'Trình mô phỏng lắp ráp PC này có miễn phí không?',
    'Is this laptop repair simulator free?': 'Trình mô phỏng sửa chữa laptop này có miễn phí không?',
    'Is this phone repair simulator free?': 'Trình mô phỏng sửa chữa điện thoại này có miễn phí không?',
    'Is this tablet repair simulator free?': 'Trình mô phỏng sửa chữa máy tính bảng này có miễn phí không?',
    'Yes. It runs in your browser with no download, account or payment.': 'Có. Ứng dụng chạy trực tiếp trên trình duyệt, không cần tải về, đăng ký hay trả phí.',
    'Does it work on phones and tablets?': 'Có dùng được trên điện thoại và máy tính bảng không?',
    'Yes. Drag parts with your finger, pinch to zoom and drag to look around.': 'Có. Bạn có thể kéo linh kiện bằng ngón tay, chụm hai ngón để phóng to và kéo để xoay góc nhìn.',
    'Is it useful for CompTIA A+ or IT Essentials practice?': 'Ứng dụng có hữu ích cho thực hành CompTIA A+ hoặc IT Essentials không?',
    'It follows a typical PC assembly lab: ESD safety, CPU and RAM installation, standoffs, PCIe cards, SATA and power cables, and front-panel headers. It\'s good revision before a practical.': 'Bài thực hành bám sát quy trình lắp ráp PC chuẩn: chống tĩnh điện ESD, lắp CPU và RAM, chân đế đồng, card PCIe, cáp SATA, cáp nguồn và cụm dây mặt trước. Rất tốt để ôn tập trước giờ thực hành.',
    'Can I upgrade a laptop\'s CPU?': 'Có thể nâng cấp CPU của laptop không?',
    'Usually not: most laptop CPUs are soldered to the board. RAM (if it uses SO-DIMM slots), the M.2 SSD and the Wi-Fi card are the common upgrades, and this lab covers all three.': 'Thường là không: đa số CPU laptop được hàn trực tiếp lên bo mạch. Các linh kiện thường nâng cấp được là RAM (nếu có khe SO-DIMM), ổ SSD M.2 và card Wi-Fi — bài thực hành này bao gồm cả ba.',
    'What is long screw damage?': 'Lỗi hỏng mạch do ốc dài (long screw damage) là gì?',
    'Phone screws come in very similar sizes. A screw that is too long for its hole can punch through the layers of the logic board underneath and permanently damage the phone. This lab makes you pick the right one.': 'Ốc vít điện thoại có kích thước rất giống nhau. Nếu vặn ốc quá dài vào lỗ ngắn, đầu ốc có thể xuyên thủng các lớp mạch bên dưới và làm hỏng vĩnh viễn máy. Bài thực hành này yêu cầu bạn chọn đúng độ dài ốc.',
    'What is the difference between the LCD and the digitizer?': 'Sự khác nhau giữa tấm nền LCD và lớp cảm ứng (digitizer) là gì?',
    'The LCD shows the picture. The digitizer is the touch-sensitive front glass. On many tablets they are separate parts with separate connectors, so a cracked glass can be replaced without a new LCD.': 'LCD là phần hiển thị hình ảnh, còn digitizer là lớp kính cảm ứng phía trước. Trên nhiều máy tính bảng, hai bộ phận này tách rời với đầu nối riêng nên có thể thay mặt kính vỡ mà không cần thay LCD.',
    'Why connect the battery last?': 'Vì sao phải kết nối pin sau cùng?',
    'A connected battery can short-circuit components while you plug in other connectors. Disconnect it first when you open a phone, and connect it last when you close one.': 'Pin đang cấp nguồn có thể gây chập cháy linh kiện khi bạn cắm các dây khác. Luôn ngắt kết nối pin đầu tiên khi tháo máy và cắm pin cuối cùng khi lắp lại.',
    'A connected battery can short-circuit components while you plug in other connectors. Disconnect it first when you open a tablet, and connect it last when you close one.': 'Pin đang cấp nguồn có thể gây chập cháy linh kiện khi bạn cắm các dây khác. Luôn ngắt kết nối pin đầu tiên khi tháo máy tính bảng và cắm pin cuối cùng khi lắp lại.',
    '📖 Read the 60-step guide: how to build a PC': '📖 Đọc hướng dẫn 60 bước: Cách lắp ráp PC',
    '📖 Read the 39-step guide: how to assemble a laptop': '📖 Đọc hướng dẫn 39 bước: Cách lắp ráp laptop',
    '📖 Read the 28-step guide: how to repair a phone': '📖 Đọc hướng dẫn 28 bước: Cách sửa chữa điện thoại',
    '📖 Read the 28-step guide: how to repair a tablet': '📖 Đọc hướng dẫn 28 bước: Cách sửa chữa máy tính bảng',
    '🎓 Practice': '🎓 Thực hành',
    'Targets are always highlighted. Good for learning the procedure.': 'Các vị trí mục tiêu luôn được đánh dấu sáng. Phù hợp để học quy trình.',
    '🏆 Challenge': '🏆 Thử thách',
    'No highlights. Hints cost 25 points. Best score is saved.': 'Không đánh dấu sẵn. Mỗi lần gợi ý trừ 25 điểm. Lưu điểm cao nhất.',
    '🎓 Educational simulation · Not affiliated with Cisco · MIT License · More labs: <a href="laptop.html">💻 Laptop</a> · <a href="phone.html">📱 Phone</a> · <a href="tablet.html">📲 Tablet</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Disclaimer</a>': '🎓 Mô phỏng giáo dục · Không liên kết với Cisco · Giấy phép MIT · Bài thực hành khác: <a href="laptop.html">💻 Laptop</a> · <a href="phone.html">📱 Điện thoại</a> · <a href="tablet.html">📲 Máy tính bảng</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Lưu ý</a>',
    '🎓 Educational simulation · Not affiliated with Cisco · MIT License · More labs: <a href="index.html">🖥 Desktop PC</a> · <a href="phone.html">📱 Phone</a> · <a href="tablet.html">📲 Tablet</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Disclaimer</a>': '🎓 Mô phỏng giáo dục · Không liên kết với Cisco · Giấy phép MIT · Bài thực hành khác: <a href="index.html">🖥 PC để bàn</a> · <a href="phone.html">📱 Điện thoại</a> · <a href="tablet.html">📲 Máy tính bảng</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Lưu ý</a>',
    '🎓 Educational simulation · Not affiliated with Cisco · MIT License · <a href="index.html">Build a desktop PC</a> · <a href="laptop.html">Assemble a laptop</a> · <a href="tablet.html">Repair a tablet</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Disclaimer</a>': '🎓 Mô phỏng giáo dục · Không liên kết với Cisco · Giấy phép MIT · <a href="index.html">Lắp ráp PC bàn</a> · <a href="laptop.html">Lắp ráp laptop</a> · <a href="tablet.html">Sửa máy tính bảng</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Lưu ý</a>',
    '🎓 Educational simulation · Not affiliated with Cisco · MIT License · <a href="index.html">Build a desktop PC</a> · <a href="laptop.html">Assemble a laptop</a> · <a href="phone.html">Repair a phone</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Disclaimer</a>': '🎓 Mô phỏng giáo dục · Không liên kết với Cisco · Giấy phép MIT · <a href="index.html">Lắp ráp PC bàn</a> · <a href="laptop.html">Lắp ráp laptop</a> · <a href="phone.html">Sửa điện thoại</a> · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Lưu ý</a>',
    '🎓 Educational simulation · Not affiliated with Cisco · MIT License · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Disclaimer</a>': '🎓 Mô phỏng giáo dục · Không liên kết với Cisco · Giấy phép MIT · <a href="#" onclick="document.getElementById(\'aboutO\').classList.remove(\'hidden\');return false">Lưu ý</a>',

    // About modal content
    'ⓘ About <b>Device Lab</b>': 'ⓘ Giới thiệu <b>Device Lab</b>',
    'ⓘ About the <b>Laptop Lab</b>': 'ⓘ Giới thiệu <b>Laptop Lab</b>',
    'ⓘ About the <b>Phone Lab</b>': 'ⓘ Giới thiệu <b>Phone Lab</b>',
    'ⓘ About the <b>Tablet Lab</b>': 'ⓘ Giới thiệu <b>Tablet Lab</b>',
    '<b>For educational purposes only.</b> This is a practice simulation for rehearsing the steps of a PC assembly lab. It simplifies real hardware and is <b>not</b> a substitute for manufacturer documentation, your instructor, or hands-on supervised practice.': '<b>Chỉ dùng cho mục đích học tập.</b> Đây là mô phỏng thực hành các bước lắp ráp PC. Phần cứng được đơn giản hóa và <b>không</b> thay thế cho tài liệu của nhà sản xuất, giảng viên hoặc thực hành trực tiếp có giám sát.',
    '<b>For educational purposes only.</b> This is a practice simulation for rehearsing the steps of a laptop assembly lab. It simplifies real hardware and is <b>not</b> a substitute for the manufacturer\'s service manual, your instructor, or hands-on supervised practice. Laptop designs vary a lot, so always follow the service manual for your model.': '<b>Chỉ dùng cho mục đích học tập.</b> Đây là mô phỏng thực hành lắp ráp laptop. Phần cứng được đơn giản hóa và <b>không</b> thay thế cho tài liệu bảo trì của hãng, giảng viên hoặc thực hành trực tiếp. Thiết kế mỗi dòng laptop khác nhau nên hãy luôn theo hướng dẫn của mẫu máy thực tế.',
    '<b>For educational purposes only.</b> This is a practice simulation for rehearsing the steps of a phone repair lab. It simplifies real hardware and is <b>not</b> a substitute for the manufacturer\'s service manual, your instructor, or hands-on supervised practice. Phone designs vary a lot, so always follow the repair guide for your model.': '<b>Chỉ dùng cho mục đích học tập.</b> Đây là mô phỏng thực hành sửa chữa điện thoại. Phần cứng được đơn giản hóa và <b>không</b> thay thế cho tài liệu của hãng, giảng viên hoặc thực hành trực tiếp. Hãy luôn tuân theo hướng dẫn sửa chữa đúng dòng máy.',
    '<b>For educational purposes only.</b> This is a practice simulation for rehearsing the steps of a tablet repair lab. It simplifies real hardware and is <b>not</b> a substitute for the manufacturer\'s service manual, your instructor, or hands-on supervised practice. Tablet designs vary a lot, so always follow the repair guide for your model.': '<b>Chỉ dùng cho mục đích học tập.</b> Đây là mô phỏng thực hành sửa chữa máy tính bảng. Phần cứng được đơn giản hóa và <b>không</b> thay thế cho tài liệu của hãng, giảng viên hoặc thực hành trực tiếp. Hãy luôn tuân theo hướng dẫn sửa chữa đúng dòng máy.',
    'Not affiliated with, endorsed by, or sponsored by Cisco Systems, Inc. or the Cisco Networking Academy. "Cisco" is a trademark of Cisco Systems, Inc. All game text, art and code are original.': 'Không liên kết, không được chứng thực hay tài trợ bởi Cisco Systems, Inc. hoặc Cisco Networking Academy. "Cisco" là nhãn hiệu của Cisco Systems, Inc. Toàn bộ nội dung, đồ họa và mã nguồn đều được xây dựng độc lập.',
    'Hardware names in the game (e.g. "BENCH B75-ATX") are fictional. When working on real computers: unplug the power, use ESD protection, and follow the manufacturer\'s instructions.': 'Tên linh kiện trong mô phỏng (ví dụ "BENCH B75-ATX") là giả định. Khi thao tác trên máy tính thật: hãy rút nguồn điện, dùng thiết bị chống tĩnh điện ESD và làm theo hướng dẫn nhà sản xuất.',
    'Hardware names in the game (e.g. "BenchBook LB-14") are fictional. When working on real laptops: unplug the adapter, disconnect the battery, use ESD protection, and never install a swollen battery.': 'Tên thiết bị trong mô phỏng (ví dụ "BenchBook LB-14") là giả định. Khi thao tác trên laptop thật: hãy rút bộ sạc, ngắt pin trước, chống tĩnh điện ESD và tuyệt đối không lắp pin bị phồng.',
    'Hardware names in the game (e.g. "BenchPhone 6") are fictional. When working on real phones: switch the phone off, disconnect the battery first, use plastic tools on connectors and batteries, and never install a swollen battery.': 'Tên thiết bị trong mô phỏng (ví dụ "BenchPhone 6") là giả định. Khi sửa điện thoại thật: hãy tắt nguồn, ngắt pin đầu tiên, dùng dụng cụ nhựa cho đầu nối/pin và không bao giờ lắp pin bị phồng.',
    'Hardware names in the game (e.g. "BenchTab 11") are fictional. When working on real tablets: switch the tablet off, disconnect the battery first, use plastic tools, protect the LCD from pressure, and never install a swollen battery.': 'Tên thiết bị trong mô phỏng (ví dụ "BenchTab 11") là giả định. Khi sửa máy tính bảng thật: hãy tắt nguồn, ngắt pin trước, dùng dụng cụ nhựa, tránh đè mạnh lên LCD và không lắp pin bị phồng.',
    'Game code © 2026 Htet Myark Aung, released under the MIT License (see <code>LICENSE</code>). Provided "as is", without warranty of any kind. 3D rendering by three.js (MIT).': 'Mã nguồn © 2026 Htet Myark Aung, phát hành theo giấy phép MIT (xem <code>LICENSE</code>). Cung cấp nguyên trạng, không kèm bảo hành. Đồ họa 3D dùng three.js (MIT).',
    'Game code © 2026 Htet Myark Aung, released under the MIT License (see <code>LICENSE</code>). Provided "as is", without warranty of any kind. 2D rendering using inline SVG (works offline).': 'Mã nguồn © 2026 Htet Myark Aung, phát hành theo giấy phép MIT (xem <code>LICENSE</code>). Cung cấp nguyên trạng, không kèm bảo hành. Đồ họa 2D dùng SVG (chạy ngoại tuyến).',

    // =================== PC 3D & 2D ITEMS ===================
    'Power supply (ATX)': 'Bộ nguồn (ATX)',
    'Motherboard': 'Bo mạch chủ (Mainboard)',
    'Antistatic wrist strap': 'Vòng tay chống tĩnh điện',
    'CPU': 'Bộ xử lý (CPU)',
    'Thermal compound': 'Keo tản nhiệt',
    'Heat sink / fan assembly': 'Cụm tản nhiệt & quạt CPU',
    'Cooler fan cable': 'Cáp nguồn quạt CPU',
    'RAM module': 'Thanh RAM',
    'I/O shield': 'Tấm chắn cổng I/O',
    'Hard disk drive (3.5")': 'Ổ đĩa cứng HDD (3.5")',
    'Optical drive (5.25")': 'Ổ đĩa quang DVD (5.25")',
    'Network card (NIC)': 'Card mạng LAN (NIC)',
    'Wireless NIC': 'Card mạng không dây (Wi-Fi)',
    'Video adapter card': 'Card đồ họa (GPU)',
    '24-pin main power': 'Cáp nguồn chính 24-pin',
    '8-pin CPU (aux) power': 'Cáp nguồn phụ CPU 8-pin',
    'SATA power connector': 'Đầu cáp nguồn SATA',
    'PCIe 6+2-pin power': 'Cáp nguồn PCIe 6+2-pin',
    'SATA data cable #1': 'Cáp dữ liệu SATA #1',
    'SATA cable #1, free end': 'Đầu còn lại cáp SATA #1',
    'SATA data cable #2': 'Cáp dữ liệu SATA #2',
    'SATA cable #2, free end': 'Đầu còn lại cáp SATA #2',
    'POWER SW lead': 'Dây nút nguồn (POWER SW)',
    'RESET SW lead': 'Dây nút khởi động lại (RESET SW)',
    'POWER LED lead': 'Dây đèn nguồn (POWER LED)',
    'HDD LED lead': 'Dây đèn ổ cứng (HDD LED)',
    'Speaker lead': 'Dây loa hệ thống (SPEAKER)',
    'Front USB connector': 'Đầu nối USB mặt trước',
    'Front HD Audio connector': 'Đầu nối âm thanh HD Audio',
    '27" Monitor': 'Màn hình 27"',
    'Mechanical keyboard': 'Bàn phím cơ',
    'Optical mouse': 'Chuột quang',
    'Monitor cable (HDMI)': 'Cáp màn hình (HDMI)',
    'Keyboard cable (USB)': 'Cáp bàn phím (USB)',
    'Mouse cable (USB)': 'Cáp chuột (USB)',
    'Keyboard (USB)': 'Bàn phím (USB)',
    'Mouse (USB)': 'Chuột (USB)',
    'Ethernet cable': 'Cáp mạng Ethernet',
    'Wireless antenna': 'Ăng-ten Wi-Fi',
    'AC power cable': 'Dây nguồn AC',

    // =================== PC PARTS ===================
    'Install the Power Supply': 'Lắp đặt Bộ nguồn',
    'Install the Motherboard': 'Lắp đặt Bo mạch chủ',
    'Install the Drives': 'Lắp đặt Ổ đĩa',
    'Install Adapter Cards': 'Lắp đặt Card mở rộng',
    'Install Internal Cables': 'Kết nối Cáp bên trong',
    'Install Front Panel Cables': 'Kết nối Cáp mặt trước',
    'Complete the Computer Assembly': 'Hoàn thiện Lắp ráp Máy tính',

    // =================== PC 3D & 2D STEPS ===================
    'Remove the side panel screws': 'Tháo ốc nắp hông thùng máy',
    'Click a screw on the back edge of the case to remove both side panel screws.': 'Nhấp vào một con ốc ở mép sau thùng máy để tháo cả hai ốc nắp hông.',
    'Click a thumbscrew on the rear edge of the case to remove both side panel screws.': 'Nhấp vào một con ốc ở mép sau thùng máy để tháo cả hai ốc nắp hông.',
    'Remove the side panel': 'Tháo nắp hông thùng máy',
    'Click the glass side panel to slide it off the case.': 'Nhấp vào tấm kính hông để trượt và tháo nó khỏi thùng máy.',
    'Click the side panel to slide it off the case.': 'Nhấp vào nắp hông để trượt và tháo nó khỏi thùng máy.',
    'Install the power supply': 'Lắp bộ nguồn (PSU)',
    'Drag the power supply into the PSU bay at the top rear of the case, lining its screw holes up with the case.': 'Kéo bộ nguồn vào khoang PSU ở góc trên phía sau thùng máy sao cho các lỗ ốc khớp với vỏ máy.',
    'Secure the power supply': 'Cố định bộ nguồn',
    'Click any screw on the back of the case to fasten all PSU screws.': 'Nhấp vào bất kỳ con ốc nào ở mặt sau thùng máy để vặn chặt toàn bộ ốc bộ nguồn.',
    'Confirm voltage setting': 'Xác nhận mức điện áp',
    'Set the voltage selection switch': 'Chọn điện áp nguồn điện',
    'Many modern PSUs are auto-ranging and have no switch. If yours has one, it must match your local mains voltage.': 'Nhiều bộ nguồn hiện đại tự động nhận dải điện áp và không có công tắc này. Nếu có, phải chọn đúng điện áp lưới điện địa phương.',
    'Lay out the parts on the antistatic mat': 'Đặt bo mạch lên tấm chống tĩnh điện',
    'Drag the motherboard onto the antistatic mat. The CPU, cooler and RAM go on here, before the board goes into the case.': 'Kéo bo mạch chủ lên tấm lót chống tĩnh điện. Ta sẽ lắp CPU, tản nhiệt và RAM tại đây trước khi đưa bo mạch vào thùng máy.',
    'Put on the antistatic wrist strap': 'Đeo vòng tay chống tĩnh điện',
    'Drag the wrist strap to the <b>GND</b> snap on the corner of the mat. Ground yourself before you touch the CPU or RAM.': 'Kéo vòng tay chống tĩnh điện vào nút bấm <b>GND</b> ở góc tấm lót để xả tĩnh điện trước khi chạm vào CPU hoặc RAM.',
    'Drag the wrist strap to the <b>GND</b> snap on the mat. Ground yourself before you touch the CPU or RAM.': 'Kéo vòng tay chống tĩnh điện vào nút bấm <b>GND</b> trên tấm lót để xả tĩnh điện trước khi chạm vào CPU hoặc RAM.',
    'Open the CPU socket': 'Mở socket CPU',
    'Click the load lever beside the socket to release it and lift the load plate.': 'Nhấp vào cần gạt bên cạnh socket để mở khóa và nâng nắp giữ CPU lên.',
    'These are general steps for an LGA socket. Your CPU and motherboard may differ, so always follow the manufacturer\'s instructions.': 'Đây là các bước chuẩn cho socket LGA. CPU và bo mạch chủ thực tế có thể khác, hãy luôn làm theo hướng dẫn của nhà sản xuất.',
    'Install the CPU (align Pin 1)': 'Lắp CPU (căn đúng Chân số 1)',
    'Find Pin 1. The <b>gold triangle</b> on the CPU must sit over the socket\'s gold triangle. Click the CPU in the tray to rotate it, then drop it in.': 'Tìm Chân số 1 (Pin 1). <b>Tam giác màu vàng</b> trên CPU phải trùng khớp với tam giác vàng trên socket. Nhấp vào CPU trong khay để xoay rồi thả vào socket.',
    'Find Pin 1. The <b>gold triangle</b> on the CPU must sit over the socket\'s triangle (bottom-left). Click the CPU in the tray to rotate it, then drop it in.': 'Tìm Chân số 1 (Pin 1). <b>Tam giác màu vàng</b> trên CPU phải khớp với dấu tam giác ở góc dưới bên trái socket. Nhấp vào CPU trong khay để xoay rồi đặt vào.',
    'The CPU can be damaged if it is installed incorrectly. Never force it.': 'CPU có thể bị hỏng nếu lắp sai chiều. Tuyệt đối không dùng lực ép mạnh.',
    'Close the load plate': 'Đóng nắp giữ CPU',
    'Click the lever to lower the load plate and lock the lever under its retention tab.': 'Nhấp vào cần gạt để hạ nắp giữ xuống và gài cần vào ngàm khóa.',
    'Apply thermal compound': 'Tra keo tản nhiệt',
    'Apply a small, pea-sized amount of thermal compound to the centre of the CPU.': 'Tra một lượng nhỏ keo tản nhiệt bằng hạt đậu vào chính giữa bề mặt CPU.',
    'Only needed if the heat sink doesn\'t already have compound applied.': 'Chỉ cần tra nếu đế tản nhiệt chưa có sẵn lớp keo từ nhà sản xuất.',
    'Place the heat sink / fan': 'Đặt cụm tản nhiệt & quạt CPU',
    'Line the cooler\'s four push-pins up with the holes around the socket and set it onto the CPU.': 'Căn thẳng bốn chân chốt của bộ tản nhiệt với bốn lỗ quanh socket rồi đặt nhẹ lên CPU.',
    'Line the cooler\'s retainers up with the four holes around the socket and set it onto the CPU.': 'Căn thẳng bốn chốt giữ của bộ tản nhiệt với bốn lỗ quanh socket rồi đặt lên CPU.',
    'Lock the cooler push-pins': 'Khóa các chốt tản nhiệt',
    'Click each of the four push-pins to press it down and lock the cooler. Work diagonally.': 'Nhấp vào từng chân chốt trong bốn chốt để nhấn xuống và khóa chặt bộ tản nhiệt theo đường chéo.',
    'Tighten the cooler retainers': 'Khóa các chốt tản nhiệt',
    'Click each of the four retainer pins to lock the cooler down.': 'Nhấp vào từng chân chốt trong bốn chốt để khóa chặt bộ tản nhiệt.',
    'Plug in the CPU fan': 'Cắm dây quạt CPU',
    'Plug the cooler\'s fan cable into the correct fan header. Read the labels printed on the board.': 'Cắm cáp nguồn quạt tản nhiệt vào đúng chân cắm quạt CPU. Hãy đọc kỹ nhãn in trên bo mạch.',
    'Plug the cooler\'s fan cable into the correct fan header. Check the labels printed on the board.': 'Cắm cáp nguồn quạt tản nhiệt vào đúng chân cắm quạt CPU. Kiểm tra kỹ nhãn in trên bo mạch.',
    'Install the RAM': 'Lắp thanh RAM thứ nhất',
    'Line up the notch on the module with the key in the slot. Click the module in the tray to flip it, then press it into a slot until the latches close.': 'Căn thẳng rãnh khuyết trên thanh RAM với gờ khóa trong khe cắm. Nhấp vào thanh RAM trong khay để lật chiều, sau đó ấn vào khe cho đến khi ngàm kẹp đóng lại.',
    'Line up the notch on the module with the key in the slot. Click the module in the tray to flip it, then press it into a slot until the side tabs lock.': 'Căn thẳng rãnh khuyết trên thanh RAM với gờ khóa trong khe cắm. Nhấp vào thanh RAM trong khay để lật chiều rồi ấn vào khe cho đến khi lẫy hai bên khóa lại.',
    'Install the second RAM module': 'Lắp thanh RAM thứ hai',
    'Install the additional module the same way. Tip: matching-colour slots run in dual-channel mode.': 'Lắp thanh RAM thứ hai tương tự. Mẹo: cắm vào hai khe cùng màu để chạy chế độ kênh đôi (Dual-Channel).',
    'Install the motherboard standoffs': 'Lắp chân đế đồng (standoff)',
    'Click any marked hole on the motherboard tray to install all brass standoffs. Standoffs stop the board shorting against the case.': 'Nhấp vào bất kỳ lỗ đánh dấu nào trên khay mainboard để lắp toàn bộ chân đế đồng. Chân đế giúp bo mạch không chạm chập vào vỏ kim loại.',
    'Click any marked hole in the case to install all brass standoffs. Standoffs stop the board shorting against the case.': 'Nhấp vào bất kỳ lỗ đánh dấu nào trong vỏ máy để lắp toàn bộ chân đế đồng. Chân đế giúp bo mạch không chạm chập vào vỏ kim loại.',
    'Install the I/O connector plate': 'Lắp tấm chắn cổng I/O',
    'Drag the I/O shield into the rectangular opening in the back of the case.': 'Kéo tấm chắn I/O vào ô chữ nhật ở mặt sau thùng máy.',
    'Drag the I/O shield into the rectangular opening at the back of the case.': 'Kéo tấm chắn I/O vào ô chữ nhật ở mặt sau thùng máy.',
    'Place the motherboard in the case': 'Đặt bo mạch chủ vào thùng máy',
    'Drag the motherboard from the mat into the case (grab it anywhere on the board). Its rear ports slide into the I/O shield and its holes line up with the standoffs.': 'Kéo bo mạch chủ từ tấm lót vào trong thùng máy (nhấn giữ bất kỳ đâu trên bo mạch). Các cổng sau sẽ khớp vào tấm chắn I/O và các lỗ ốc thẳng hàng với chân đế đồng.',
    'Drag the motherboard from the mat into the case. Its rear ports line up with the I/O shield and its holes with the standoffs.': 'Kéo bo mạch chủ từ tấm lót vào thùng máy sao cho cụm cổng sau khớp với tấm chắn I/O và lỗ ốc trùng chân đế đồng.',
    'Secure the motherboard': 'Cố định bo mạch chủ',
    'Fasten the motherboard to each standoff.': 'Nhấp vào ốc để cố định bo mạch chủ lên các chân đế đồng.',
    'Install the hard disk drive': 'Lắp ổ đĩa cứng (HDD)',
    'Slide the hard drive into a 3.5" drive bay until its screw holes line up.': 'Trượt ổ đĩa cứng vào khay 3.5" cho đến khi các lỗ ốc thẳng hàng.',
    'Slide the hard drive into a 3.5" bay from inside the case until the screw holes line up.': 'Trượt ổ đĩa cứng vào khay 3.5" từ bên trong thùng máy cho đến khi lỗ ốc thẳng hàng.',
    'Secure the hard disk drive': 'Cố định ổ đĩa cứng',
    'Fasten the drive to the cage with the drive screws.': 'Vặn ốc cố định ổ đĩa cứng vào khung khay ổ đĩa.',
    'Fasten the drive to the bay with the drive screws.': 'Vặn ốc cố định ổ đĩa cứng vào khay ổ đĩa.',
    'Remove the 5.25" bay cover': 'Tháo nắp che khay 5.25"',
    'Click the blanking cover on the top 5.25" bay at the front of the case.': 'Nhấp vào tấm chắn ở khay 5.25" trên cùng phía mặt trước thùng máy để tháo ra.',
    'Install the optical drive': 'Lắp ổ đĩa quang (DVD)',
    'Insert the optical drive from the front until its face is flush with the case and the screw holes line up.': 'Đưa ổ đĩa quang vào từ mặt trước cho đến khi mặt ổ đĩa phẳng với vỏ máy và lỗ ốc thẳng hàng.',
    'Secure the optical drive': 'Cố định ổ đĩa quang',
    'Fasten the optical drive with the drive screws.': 'Vặn ốc cố định ổ đĩa quang vào khay.',
    'Install the wired NIC': 'Lắp card mạng LAN (NIC)',
    'Click a <b>slot cover</b> on the inside of the rear wall to remove it, then drag the wired NIC into a compatible expansion slot. A <b>PCIe x1</b> slot is enough.': 'Nhấp vào <b>nắp che khe</b> ở mặt trong vách sau để tháo ra, sau đó kéo card mạng LAN vào khe mở rộng tương thích. Chỉ cần khe <b>PCIe x1</b>.',
    'Click a <b>slot cover</b> on the back of the case to remove it, then drag the wired NIC into a compatible expansion slot. A <b>PCIe x1</b> slot is enough.': 'Nhấp vào <b>nắp che khe</b> ở mặt sau thùng máy để tháo ra, sau đó kéo card mạng LAN vào khe mở rộng tương thích. Chỉ cần khe <b>PCIe x1</b>.',
    'Secure the wired NIC': 'Cố định card mạng LAN',
    'Install the wireless NIC': 'Lắp card Wi-Fi không dây',
    'Click a <b>slot cover</b> on the inside of the rear wall to remove it, then drag the wireless NIC into a compatible expansion slot. A <b>PCIe x1</b> slot is enough.': 'Nhấp vào <b>nắp che khe</b> ở mặt trong vách sau để tháo ra, sau đó kéo card Wi-Fi vào khe mở rộng tương thích. Chỉ cần khe <b>PCIe x1</b>.',
    'Click a <b>slot cover</b> on the back of the case to remove it, then drag the wireless NIC into a compatible expansion slot. A <b>PCIe x1</b> slot is enough.': 'Nhấp vào <b>nắp che khe</b> ở mặt sau thùng máy để tháo ra, sau đó kéo card Wi-Fi vào khe mở rộng tương thích. Chỉ cần khe <b>PCIe x1</b>.',
    'Secure the wireless NIC': 'Cố định card Wi-Fi',
    'Install the video adapter card': 'Lắp card đồ họa (GPU)',
    'Click a <b>slot cover</b> on the inside of the rear wall to remove it, then drag the video adapter card into a compatible expansion slot. A video card needs a <b>PCIe x16</b> slot.': 'Nhấp vào <b>nắp che khe</b> ở mặt trong vách sau để tháo ra, sau đó kéo card đồ họa vào khe mở rộng tương thích. Card đồ họa cần khe <b>PCIe x16</b>.',
    'Click a <b>slot cover</b> on the back of the case to remove it, then drag the video adapter card into a compatible expansion slot. A video card needs a <b>PCIe x16</b> slot.': 'Nhấp vào <b>nắp che khe</b> ở mặt sau thùng máy để tháo ra, sau đó kéo card đồ họa vào khe mở rộng tương thích. Card đồ họa cần khe <b>PCIe x16</b>.',
    'Secure the video adapter card': 'Cố định card đồ họa',
    'Screw the card\'s mounting bracket to the case.': 'Vặn ốc cố định thanh chắn kim loại của card vào thùng máy.',
    'Connect the 24-pin motherboard power': 'Cắm nguồn chính 24-pin cho bo mạch chủ',
    'Align the main power connector with the 24-pin socket and press until the clip clicks.': 'Căn thẳng đầu cáp nguồn chính với ổ cắm 24-pin rồi ấn vào đến khi chốt khóa kêu tách.',
    'Connect the auxiliary (CPU) power': 'Cắm nguồn phụ 8-pin cho CPU',
    'Plug the 4/8-pin auxiliary power connector into ATX_12V near the CPU until it clicks.': 'Cắm đầu nguồn phụ 4/8-pin vào cổng ATX_12V gần khu vực CPU cho đến khi khớp chốt.',
    'Connect power to a drive': 'Cắm nguồn SATA cho ổ đĩa thứ nhất',
    'Connect power to the other drive': 'Cắm nguồn SATA cho ổ đĩa còn lại',
    'Plug a SATA power connector into the hard disk drive and the optical drive (one each). Power is the <b>wider</b> port.': 'Cắm đầu nguồn SATA vào ổ đĩa cứng và ổ đĩa quang (mỗi ổ một đầu). Cổng nguồn là cổng <b>rộng hơn</b>.',
    'Connect the video card power': 'Cắm nguồn phụ cho card đồ họa',
    'Plug the PCIe power connector into the socket on the top edge of the video card.': 'Cắm đầu nguồn PCIe vào ổ cắm ở cạnh trên của card đồ họa.',
    'Only needed if your video card has a PCIe power connector.': 'Chỉ cần cắm nếu card đồ họa có cổng cấp nguồn PCIe phụ.',
    'Plug in SATA data cable at the motherboard': 'Cắm cáp dữ liệu SATA #1 vào bo mạch chủ',
    'Plug in SATA data cable #2 at the motherboard': 'Cắm cáp dữ liệu SATA #2 vào bo mạch chủ',
    'Align the SATA data cable with a free SATA port on the motherboard and push it in (drag or click the glowing port).': 'Căn cáp dữ liệu SATA với một cổng SATA còn trống trên bo mạch chủ rồi cắm vào (kéo hoặc nhấp trực tiếp vào cổng phát sáng).',
    'Align the SATA data cable with a free SATA port on the motherboard and push it in. SATA cables are keyed (L-shaped) so they only fit one way.': 'Căn cáp dữ liệu SATA với cổng SATA còn trống trên bo mạch chủ rồi ấn vào. Đầu SATA có ngàm chữ L nên chỉ vừa một chiều.',
    'Connect SATA cable to a drive': 'Kết nối cáp SATA #1 với ổ đĩa',
    'Connect SATA cable #2 to a drive': 'Kết nối cáp SATA #2 với ổ đĩa còn lại',
    'Plug the other end of the data cable into a drive\'s narrow, L-shaped <b>DATA</b> port (drag or click the glowing port).': 'Cắm đầu còn lại của cáp dữ liệu vào cổng <b>DATA</b> hẹp hình chữ L trên ổ đĩa (kéo hoặc nhấp vào cổng phát sáng).',
    'Plug the other end of the data cable into a drive\'s narrow, L-shaped data port.': 'Cắm đầu còn lại của cáp dữ liệu vào cổng dữ liệu hẹp hình chữ L trên ổ đĩa.',
    'Verify connections': 'Kiểm tra kết nối',
    'Verify the connections': 'Kiểm tra toàn bộ kết nối cáp',
    'Check that every connector is fully seated: 24-pin, CPU power, drive power and data, video card power and the CPU fan.': 'Kiểm tra chắc chắn tất cả đầu cắm đã chặt: nguồn 24-pin, nguồn CPU, cáp nguồn/dữ liệu ổ đĩa, nguồn card đồ họa và quạt CPU.',
    'The fan power step was done in Part 2 when the cooler went on.': 'Bước cắm nguồn quạt CPU đã được thực hiện ở Phần 2 khi lắp tản nhiệt.',
    'Connect the reset switch': 'Cắm dây nút Reset',
    'Press the RESET SW lead onto the RST pins of the F_PANEL header.': 'Cắm dây RESET SW vào hai chân RST trên cụm chân F_PANEL.',
    'Press the RESET SW lead onto the RESET pins of the F_PANEL header.': 'Cắm dây RESET SW vào hai chân RESET trên cụm chân F_PANEL.',
    'Connect the power switch': 'Cắm dây nút Nguồn (Power)',
    'Press the POWER SW lead onto the PWR pins.': 'Cắm dây POWER SW vào hai chân PWR.',
    'Press the POWER SW lead onto the PWR_SW pins.': 'Cắm dây POWER SW vào hai chân PWR_SW.',
    'Connect the power LED': 'Cắm dây đèn báo nguồn (Power LED)',
    'Press the POWER LED lead onto the PLED pins. Mind the + / − polarity.': 'Cắm dây POWER LED vào chân PLED. Chú ý đúng cực dương (+) và cực âm (−).',
    'Connect the HDD LED': 'Cắm dây đèn báo ổ cứng (HDD LED)',
    'Press the HDD LED lead onto the HDD pins. Mind the + / − polarity.': 'Cắm dây HDD LED vào chân HDD. Chú ý đúng cực dương (+) và cực âm (−).',
    'Press the HDD LED lead onto the HDD_LED pins. Mind the + / − polarity.': 'Cắm dây HDD LED vào chân HDD_LED. Chú ý đúng cực dương (+) và cực âm (−).',
    'Connect the speaker': 'Cắm dây loa hệ thống (Speaker)',
    'Press the speaker lead onto the SPK header.': 'Cắm dây loa hệ thống vào chân cắm SPK.',
    'Press the speaker lead onto the SPEAKER header.': 'Cắm dây loa hệ thống vào chân cắm SPEAKER.',
    'Connect the front USB': 'Cắm cáp USB mặt trước',
    'Plug the front USB connector into F_USB. The missing pin keys it.': 'Cắm đầu nối USB mặt trước vào cụm chân F_USB. Chân khuyết giúp định hướng đúng chiều.',
    'Connect the front audio': 'Cắm cáp âm thanh mặt trước',
    'Plug the HD Audio connector into F_AUDIO.': 'Cắm đầu nối HD Audio vào cụm chân F_AUDIO.',
    'Verify the front-panel connections': 'Kiểm tra kết nối cụm dây mặt trước',
    'Check every lead is fully seated on the correct pins.': 'Kiểm tra tất cả dây đã được cắm chặt và đúng vị trí chân.',
    'If an LED or switch doesn\'t work at first power-on, remove that connector, turn it around and reconnect it.': 'Nếu đèn LED hoặc công tắc không hoạt động khi bật máy lần đầu, hãy rút đầu cắm đó ra, đảo chiều rồi cắm lại.',
    'Attach the side panel': 'Lắp lại nắp hông thùng máy',
    'Click the outline to put the glass side panel back on.': 'Nhấp vào khung đánh dấu để lắp lại tấm kính hông cho thùng máy.',
    'Click the outline to put the side panel back on.': 'Nhấp vào khung đánh dấu để lắp lại nắp hông cho thùng máy.',
    'Secure the side panel': 'Vặn ốc nắp hông',
    'Click a thumbscrew on the back edge to fasten both side panel screws.': 'Nhấp vào một con ốc ở mép sau để vặn chặt cả hai ốc nắp hông.',
    'Fasten the panel screws on the rear edge.': 'Vặn chặt các ốc cố định nắp hông ở mép sau.',
    'Place the monitor on the computer desk': 'Đặt màn hình lên bàn máy tính',
    'Drag or click to place the 27" monitor onto the computer desk beside the PC case.': 'Kéo hoặc nhấp để đặt màn hình 27" lên bàn máy tính bên cạnh thùng máy PC.',
    'Place the keyboard on the computer desk': 'Đặt bàn phím lên bàn máy tính',
    'Drag or click to place the mechanical keyboard onto the desk pad in front of the monitor.': 'Kéo hoặc nhấp để đặt bàn phím cơ lên tấm lót bàn phía trước màn hình.',
    'Place the mouse on the computer desk': 'Đặt chuột lên bàn máy tính',
    'Drag or click to place the optical mouse beside the keyboard on the desk pad.': 'Kéo hoặc nhấp để đặt chuột quang bên cạnh bàn phím trên tấm lót bàn.',
    'Connect the monitor (HDMI)': 'Kết nối cáp màn hình (HDMI)',
    'Plug the HDMI cable into the video card port to connect the PC to the 27" monitor on the desk.': 'Cắm cáp HDMI vào cổng trên card đồ họa để nối thùng máy với màn hình 27" trên bàn.',
    'Attach the monitor cable': 'Kết nối cáp màn hình',
    'Plug the monitor cable into the video port (see the rear view on the right) and tighten its connector.': 'Cắm cáp màn hình vào cổng xuất hình ảnh (xem hình mặt sau ở bên phải) và cố định đầu cắm.',
    'Connect the keyboard cable': 'Kết nối cáp bàn phím',
    'Plug the keyboard USB cable into a free USB (or PS/2) port on the rear I/O panel.': 'Cắm cáp USB của bàn phím vào một cổng USB (hoặc PS/2) trống ở mặt sau thùng máy.',
    'Connect the mouse cable': 'Kết nối cáp chuột',
    'Plug the mouse USB cable into a free USB (or PS/2) port on the rear I/O panel.': 'Cắm cáp USB của chuột vào một cổng USB (hoặc PS/2) trống ở mặt sau thùng máy.',
    'Attach the keyboard': 'Kết nối bàn phím',
    'Plug the keyboard cable into a free USB (or PS/2) port.': 'Cắm dây bàn phím vào cổng USB (hoặc PS/2) còn trống.',
    'Attach the mouse': 'Kết nối chuột',
    'Plug the mouse cable into a free USB (or PS/2) port.': 'Cắm dây chuột vào cổng USB (hoặc PS/2) còn trống.',
    'Attach the Ethernet cable': 'Kết nối cáp mạng Ethernet',
    'Plug the network cable into an Ethernet port. The NIC you installed is a good choice.': 'Cắm dây mạng vào cổng Ethernet. Nên cắm vào card mạng NIC bạn vừa lắp.',
    'Attach the wireless antenna': 'Lắp ăng-ten Wi-Fi',
    'Screw the antennas onto the wireless NIC\'s connectors.': 'Vặn ăng-ten vào các đầu nối trên card mạng không dây.',
    'Screw the antenna onto the wireless NIC\'s antenna connectors.': 'Vặn ăng-ten vào các đầu nối trên card mạng không dây.',
    'Attach the power cable': 'Cắm dây nguồn AC',
    'Plug the AC power cable into the power supply and the desk power strip.': 'Cắm dây nguồn AC vào bộ nguồn máy tính và ổ điện trên bàn.',
    'Plug the AC power cable into the power socket on the power supply.': 'Cắm dây nguồn AC vào ổ cắm nguồn trên bộ nguồn máy tính.',
    'Switch on the power supply': 'Bật công tắc bộ nguồn',
    'Flip the PSU rocker switch on the back to I (on).': 'Gạt công tắc nguồn ở mặt sau bộ nguồn sang vị trí I (bật).',
    'Power on & verify': 'Bật nút nguồn & kiểm tra POST',
    'Press the power button on the front of the case and watch the monitor boot on the computer desk.': 'Nhấn nút nguồn ở mặt trước thùng máy và quan sát thông tin POST hiển thị trên màn hình.',
    'Press the power button on the front of the case and watch the POST.': 'Nhấn nút nguồn ở mặt trước thùng máy và quan sát quá trình khởi động POST.',
    'Press the power button above the keyboard and watch the POST on the screen.': 'Nhấn nút nguồn phía trên bàn phím và quan sát quá trình POST trên màn hình.',

    // =================== PC ERROR / EDUCATIONAL MESSAGES ===================
    '⚡ ESD risk! Put on the antistatic wrist strap before handling the CPU or RAM.': '⚡ Nguy cơ tĩnh điện ESD! Hãy đeo vòng tay chống tĩnh điện trước khi cầm vào CPU hoặc RAM.',
    'Pin 1 is misaligned! Forcing the CPU in would bend the socket pins. Click it in the tray to rotate it.': 'Chân số 1 (Pin 1) bị lệch chiều! Ép CPU vào sẽ làm cong chân socket. Hãy nhấp vào CPU trong khay để xoay đúng chiều.',
    'Apply thermal compound before mounting the cooler, or the CPU will overheat.': 'Hãy tra keo tản nhiệt trước khi lắp bộ tản nhiệt, nếu không CPU sẽ quá nhiệt.',
    'That\'s SYS_FAN. The CPU cooler belongs on CPU_FAN. Many boards won\'t boot or control the fan otherwise. Check the motherboard manual.': 'Đó là cổng SYS_FAN. Quạt CPU phải cắm vào cổng CPU_FAN, nếu không nhiều bo mạch sẽ không khởi động hoặc không điều tốc quạt.',
    'That slot already has a module in it.': 'Khe cắm đó đã có thanh RAM.',
    'The notch doesn\'t line up with the key in the slot. Flip the module (click it in the tray). Never force RAM in backwards.': 'Rãnh khuyết trên RAM chưa khớp với gờ trong khe cắm. Hãy nhấp vào thanh RAM trong khay để lật lại, tuyệt đối không ép ngược.',
    'That slot is already in use.': 'Khe cắm đó đang được sử dụng.',
    'The video card needs a full-length PCIe x16 slot.': 'Card đồ họa cần khe cắm dài PCIe x16.',
    'It would fit, but save the x16 slots for the video card. Use a short PCIe x1 slot.': 'Tuy cắm vừa nhưng hãy dành khe x16 cho card đồ họa. Hãy dùng khe ngắn PCIe x1.',
    'The slot cover is still in place. Click the matching cover on the back of the case to remove it first.': 'Nắp che khe vẫn còn nguyên. Hãy nhấp vào nắp che tương ứng ở mặt sau thùng máy để tháo ra trước.',
    'That\'s the 8-pin CPU power socket. The 24-pin main connector goes in the long socket on the right edge of the board.': 'Đó là cổng nguồn phụ CPU 8-pin. Đầu nguồn chính 24-pin cắm vào ổ cắm dài ở cạnh phải bo mạch chủ.',
    'Wrong socket! The 8-pin CPU power connector goes into ATX_12V near the top of the board.': 'Sai ổ cắm! Cáp nguồn CPU 8-pin phải cắm vào cổng ATX_12V gần cạnh trên bo mạch chủ.',
    'That\'s the narrow 7-pin data port. SATA power is the wider 15-pin connector.': 'Đó là cổng dữ liệu 7-pin hẹp. Cổng nguồn SATA là cổng 15-pin rộng hơn.',
    'That drive already has power.': 'Ổ đĩa đó đã được cắm nguồn rồi.',
    'That SATA port is already used.': 'Cổng SATA đó đã được sử dụng.',
    'That\'s the wide power port. The data cable goes in the narrow L-shaped port.': 'Đó là cổng nguồn bản rộng. Cáp dữ liệu phải cắm vào cổng hẹp hình chữ L.',
    'That drive already has a data cable.': 'Ổ đĩa đó đã được nối cáp dữ liệu rồi.',
    'Polarity reversed: the + lead must go on the + pin, or the LED won\'t light. Click the lead in the tray to flip it.': 'Ngược cực tính: dây dương (+) phải cắm vào chân (+), nếu không đèn LED sẽ không sáng. Nhấp vào dây trong khay để lật lại.',
    'With a video card installed, plug the monitor into the card. The onboard port is usually disabled.': 'Khi đã lắp card đồ họa rời, hãy cắm cáp màn hình vào cổng trên card rời vì cổng tích hợp thường tự tắt.',
    'That port is already in use.': 'Cổng đó đã được sử dụng.',

    // =================== LAPTOP ITEMS, PARTS & STEPS ===================
    'Laptop base (keyboard & palm rest)': 'Thân dưới laptop (bàn phím & kê tay)',
    'System board': 'Bo mạch hệ thống (Mainboard)',
    'Keyboard ribbon cable': 'Cáp bẹ bàn phím',
    'Touchpad ribbon cable': 'Cáp bẹ bàn di chuột (Touchpad)',
    'Display cable (eDP)': 'Cáp màn hình (eDP)',
    'Heat pipe & fan assembly': 'Cụm ống đồng tản nhiệt & quạt',
    'Fan cable': 'Cáp nguồn quạt',
    'SO-DIMM module': 'Thanh RAM SO-DIMM',
    'M.2 NVMe SSD (2280)': 'Ổ cứng SSD M.2 NVMe (2280)',
    'M.2 Wi-Fi card (2230)': 'Card Wi-Fi M.2 (2230)',
    'Antenna lead: MAIN (black)': 'Dây ăng-ten: MAIN (đen)',
    'Antenna lead: AUX (white)': 'Dây ăng-ten: AUX (trắng)',
    'Speaker pair': 'Cặp loa laptop',
    'Speaker cable': 'Cáp loa',
    'Battery (Li-ion)': 'Pin (Li-ion)',
    'Battery connector': 'Đầu nối pin',
    'USB-C power adapter (65 W)': 'Bộ sạc USB-C (65 W)',

    'Prepare the workspace': 'Chuẩn bị bàn làm việc',
    'Install the system board': 'Lắp bo mạch hệ thống',
    'Install the cooling system': 'Lắp hệ thống tản nhiệt',
    'Install memory & storage': 'Lắp RAM & ổ lưu trữ',
    'Install wireless & audio': 'Lắp Wi-Fi & loa',
    'Install the battery': 'Lắp đặt pin',
    'Close up & power on': 'Đóng máy & bật nguồn',

    'Drag the wrist strap to the <b>GND</b> snap on the corner of the mat. Laptop boards are packed tightly and every chip on them is static-sensitive.': 'Kéo vòng tay chống tĩnh điện vào nút <b>GND</b> ở góc tấm lót. Bo mạch laptop rất nhỏ gọn và mọi chip đều nhạy cảm với tĩnh điện.',
    'Lay the laptop base on the mat': 'Đặt thân máy laptop lên tấm lót',
    'Drag the laptop base onto the antistatic mat. It goes <b>upside down</b> with the lid closed underneath, so the empty inside faces you.': 'Kéo thân máy laptop lên tấm chống tĩnh điện ở tư thế <b>úp ngược</b> để phần khoang linh kiện bên trong hướng lên trên.',
    'Confirm: no power connected': 'Xác nhận: đã ngắt mọi nguồn điện',
    'Make sure there is no power': 'Đảm bảo đã ngắt hoàn toàn nguồn điện',
    'Check that the AC adapter is unplugged and no battery is connected before you work inside the laptop.': 'Kiểm tra chắc chắn đã rút bộ sạc AC và chưa kết nối pin trước khi thao tác bên trong laptop.',
    'A laptop battery can still short and damage the board even when the laptop is switched off. When you take a laptop apart, disconnect the battery first. When you put one together, connect it last.': 'Pin laptop vẫn có thể gây chập hỏng mạch ngay cả khi máy đã tắt. Khi tháo máy hãy ngắt pin đầu tiên; khi lắp máy hãy cắm pin sau cùng.',
    'Place the system board': 'Đặt bo mạch hệ thống',
    'Drag the system board into the base. Its screw holes line up with the bosses in the base.': 'Kéo bo mạch hệ thống vào thân máy sao cho các lỗ ốc thẳng hàng với chân ốc trên khung.',
    'Secure the system board': 'Cố định bo mạch hệ thống',
    'Click any screw marked on the board to fasten all system board screws.': 'Nhấp vào bất kỳ vị trí ốc nào được đánh dấu trên bo mạch để vặn chặt toàn bộ ốc.',
    'Laptop screws come in different lengths. Keep track of where each one came from: a long screw in a short hole can punch up through the keyboard deck.': 'Ốc laptop có nhiều độ dài khác nhau. Hãy ghi nhớ vị trí từng con: vặn ốc dài vào lỗ ngắn có thể làm thủng mặt bàn phím.',
    'Open the keyboard connector': 'Mở khóa đầu nối bàn phím',
    'The keyboard plugs into a <b>ZIF</b> (zero insertion force) connector beside the label KB. Click its black latch to flip it up.': 'Bàn phím kết nối qua đầu <b>ZIF</b> cạnh nhãn KB. Nhấp vào lẫy đen để bật lên.',
    'Insert the keyboard ribbon cable': 'Lắp cáp bẹ bàn phím',
    'Slide the keyboard ribbon into the open connector with the <b>gold contacts facing down</b> toward the pins. Click the cable in the tray to flip it.': 'Đưa cáp bẹ bàn phím vào khe đang mở với <b>mặt chân đồng hướng xuống dưới</b>. Nhấp vào cáp trong khay để lật chiều.',
    'Close the keyboard latch': 'Đóng lẫy khóa bàn phím',
    'Click the latch to press it back down. That clamps the ribbon in place.': 'Nhấp vào lẫy để gập xuống, kẹp chặt cáp bẹ vào vị trí.',
    'Never pull a ribbon out with the latch closed. It tears the contacts.': 'Không bao giờ rút cáp bẹ khi lẫy đang đóng vì sẽ làm rách chân tiếp xúc.',
    'Insert the touchpad ribbon cable': 'Lắp cáp bẹ touchpad',
    'The touchpad connector (TP) is already open. Slide the touchpad ribbon in with the gold contacts facing down.': 'Đầu nối touchpad (TP) đã mở sẵn. Đưa cáp bẹ vào với mặt chân đồng hướng xuống dưới.',
    'Close the touchpad latch': 'Đóng lẫy khóa touchpad',
    'Click the latch to lock the touchpad ribbon.': 'Nhấp vào lẫy để khóa chặt cáp bẹ touchpad.',
    'Connect the display cable': 'Kết nối cáp màn hình (eDP)',
    'The <b>eDP</b> cable comes out of the hinge from the screen. Press it straight down into the eDP socket at the back edge of the board.': 'Cáp <b>eDP</b> đi từ bản lề màn hình xuống. Ấn thẳng xuống ổ cắm eDP ở cạnh sau bo mạch.',
    'Apply a small amount of thermal compound to the shiny CPU die.': 'Tra một lượng nhỏ keo tản nhiệt lên bề mặt nhân CPU bóng.',
    'Laptop CPUs are soldered to the board (BGA), so there is no socket or Pin 1 to line up. Before you re-paste a used laptop, wipe off the old compound with isopropyl alcohol.': 'CPU laptop thường hàn trực tiếp lên mạch (BGA) nên không có socket hay Chân số 1. Khi tra lại keo trên máy cũ, hãy lau sạch lớp keo cũ bằng cồn isopropyl.',
    'Fit the heat pipe & fan assembly': 'Lắp cụm ống đồng & quạt tản nhiệt',
    'Lower the cooling assembly onto the CPU so its copper plate covers the die and the four screws line up with the holes around it.': 'Hạ cụm tản nhiệt lên CPU sao cho mặt đồng phủ kín nhân CPU và bốn lỗ ốc khớp với lỗ xung quanh.',
    'Tighten the heat-sink screws in order': 'Siết ốc tản nhiệt theo đúng thứ tự',
    'Click any heat-sink screw to tighten all four screws in diagonal order <b>1 → 2 → 3 → 4</b>, so the plate presses down evenly on the die.': 'Nhấp vào một con ốc tản nhiệt để siết cả bốn ốc theo thứ tự chéo <b>1 → 2 → 3 → 4</b> giúp mặt đồng ép đều lên nhân CPU.',
    'Connect the fan cable': 'Cắm cáp quạt tản nhiệt',
    'Plug the fan cable into the header labelled <b>FAN</b>. A fan that isn\'t plugged in means the laptop overheats and shuts down.': 'Cắm cáp quạt vào chân cắm có nhãn <b>FAN</b>. Nếu quên cắm quạt, laptop sẽ quá nhiệt và tự tắt.',
    'Insert the first SO-DIMM': 'Lắp thanh RAM SO-DIMM thứ nhất',
    'Line the notch up with the key in the slot. Click the module in the tray to flip it, then slide it into a slot at an angle.': 'Căn rãnh khuyết khớp với gờ trong khe. Nhấp vào thanh RAM trong khay để lật, sau đó đưa vào khe theo góc nghiêng.',
    'Press the module down': 'Nhấn thanh RAM xuống khớp khóa',
    'Laptop memory goes in at about 30° and then hinges down. Click the module to press it flat until the side clips snap over it.': 'RAM laptop lắp vào ở góc khoảng 30° rồi ép phẳng xuống. Nhấp vào thanh RAM để ấn xuống đến khi hai kẹp bên kêu tách.',
    'Insert the second SO-DIMM': 'Lắp thanh RAM SO-DIMM thứ hai',
    'Install the second module in the other slot the same way: notch lined up, in at an angle.': 'Lắp thanh RAM thứ hai vào khe còn lại tương tự: căn đúng rãnh và đưa vào theo góc nghiêng.',
    'Press the second module down': 'Nhấn thanh RAM thứ hai xuống',
    'Click the module to press it flat until both clips lock.': 'Nhấp vào thanh RAM để ấn phẳng xuống cho đến khi cả hai ngàm khóa chặt.',
    'Remove the M.2 retaining screw': 'Tháo ốc giữ khe M.2 SSD',
    'Unscrew the small screw on the standoff at the end of the long <b>M.2 SSD</b> slot. It holds the drive down later.': 'Tháo con ốc nhỏ ở cuối khe <b>M.2 SSD</b> dài dùng để giữ ổ SSD sau khi lắp.',
    'Insert the M.2 SSD': 'Lắp ổ cứng SSD M.2',
    'Slide the SSD into the long <b>M-key</b> slot, then lay it flat on the standoff. The notch in the gold edge only fits one way.': 'Đưa ổ SSD vào khe dài <b>M-key</b> rồi hạ phẳng xuống chân ốc. Rãnh khuyết trên chân đồng chỉ vừa theo một chiều.',
    'Secure the SSD': 'Cố định ổ SSD',
    'Put the retaining screw back in to hold the card flat against the standoff. Don\'t overtighten it.': 'Vặn lại ốc giữ để cố định card áp sát chân đế. Không siết quá mạnh.',
    'Remove the Wi-Fi retaining screw': 'Tháo ốc giữ khe Wi-Fi',
    'Unscrew the retaining screw at the end of the short <b>WLAN (E key)</b> slot.': 'Tháo ốc giữ ở cuối khe ngắn <b>WLAN (E key)</b>.',
    'Insert the M.2 Wi-Fi card': 'Lắp card Wi-Fi M.2',
    'Slide the Wi-Fi card into the short <b>WLAN (E key)</b> slot and lay it flat.': 'Đưa card Wi-Fi vào khe ngắn <b>WLAN (E key)</b> rồi hạ phẳng xuống.',
    'Secure the Wi-Fi card': 'Cố định card Wi-Fi',
    'Connect the MAIN antenna lead': 'Cắm dây ăng-ten MAIN (đen)',
    'The antenna leads come out of the hinge from the screen. Snap the <b>black</b> lead onto the terminal marked <b>MAIN</b>.': 'Hai dây ăng-ten đi từ bản lề màn hình ra. Ấn đầu nối dây <b>màu đen</b> vào chân có nhãn <b>MAIN</b>.',
    'Connect the AUX antenna lead': 'Cắm dây ăng-ten AUX (trắng)',
    'Snap the <b>white</b> lead onto the terminal marked <b>AUX</b>. Press straight down until it clicks.': 'Ấn đầu nối dây <b>màu trắng</b> vào chân có nhãn <b>AUX</b>. Ấn thẳng từ trên xuống đến khi kêu tách.',
    'Press antenna connectors on and lift them off straight. Don\'t pull them sideways: they break easily.': 'Luôn ấn và nhấc đầu nối ăng-ten theo phương thẳng đứng, không kéo ngang vì rất dễ gãy.',
    'Fit the speakers': 'Lắp cặp loa',
    'Drag the speaker pair into the front corners of the base.': 'Kéo cặp loa vào hai góc phía trước của thân máy.',
    'Connect the speakers': 'Cắm cáp loa',
    'Plug the speaker cable into the header labelled <b>SPK</b>.': 'Cắm dây loa vào chân cắm có nhãn <b>SPK</b>.',
    'Place the battery': 'Đặt pin vào khoang',
    'Drag the battery into the bay at the front of the base. Don\'t connect it yet.': 'Kéo pin vào khoang phía trước của thân máy. Khoan cắm cáp pin vội.',
    'Check the battery for swelling first. A swollen Li-ion battery must not be installed.': 'Kiểm tra pin xem có bị phồng hay không trước khi lắp. Tuyệt đối không lắp pin Li-ion bị phồng.',
    'Secure the battery': 'Cố định pin',
    'Fasten the battery to the base with its two screws.': 'Vặn hai con ốc cố định pin vào thân máy.',
    'Connect the battery (last)': 'Kết nối pin (bước cuối)',
    'With everything else connected, plug the battery cable into the <b>BATT</b> connector. Push it in straight and evenly.': 'Khi mọi linh kiện khác đã xong, cắm cáp pin vào đầu nối <b>BATT</b> theo phương thẳng và đều tay.',
    'Check that every connector is fully seated: keyboard, touchpad, display, fan, antennas, speakers and battery.': 'Kiểm tra tất cả đầu nối đã cắm chắc chắn: bàn phím, touchpad, màn hình, quạt, ăng-ten, loa và pin.',
    'Fit the bottom cover': 'Lắp nắp đáy laptop',
    'Click the outline to put the bottom cover on. Press around the edges so all the clips engage.': 'Nhấp vào khung đánh dấu để đặt nắp đáy lên và ép đều các cạnh cho ngàm khớp hết.',
    'Secure the bottom cover': 'Vặn ốc nắp đáy',
    'Fasten the bottom cover screws.': 'Vặn chặt các ốc cố định nắp đáy.',
    'Turn the laptop over': 'Lật ngửa và mở laptop',
    'Click the laptop to turn it right side up and open the lid.': 'Nhấp vào laptop để lật ngửa lại và mở màn hình lên.',
    'Connect the power adapter': 'Cắm bộ sạc USB-C',
    'Plug the USB-C power adapter into the USB-C port marked <b>⚡</b> (Power Delivery). Not every USB-C port can charge.': 'Cắm bộ sạc vào cổng USB-C có biểu tượng tia sét <b>⚡</b> (Power Delivery). Không phải cổng USB-C nào cũng hỗ trợ sạc.',

    // Laptop errors
    '⚡ ESD risk! Put on the antistatic wrist strap before handling the board, memory or M.2 cards.': '⚡ Nguy cơ tĩnh điện ESD! Hãy đeo vòng tay chống tĩnh điện trước khi cầm vào bo mạch, RAM hoặc card M.2.',
    'Apply thermal compound before fitting the heat sink, or the CPU will overheat.': 'Hãy tra keo tản nhiệt trước khi lắp tản nhiệt, nếu không CPU sẽ quá nhiệt.',
    'The contacts are facing up! A ribbon inserted upside down makes no contact, so the keyboard or touchpad will be dead. Click the cable in the tray to flip it, gold contacts down.': 'Mặt chân đồng đang hướng lên trên! Cắm ngược cáp bẹ sẽ không tiếp xúc khiến bàn phím hoặc touchpad không hoạt động. Nhấp vào cáp trong khay để lật mặt đồng xuống dưới.',
    'The notch doesn\'t line up with the key in the slot. Flip the module (click it in the tray). Never force a SO-DIMM in backwards.': 'Rãnh khuyết chưa khớp với gờ khóa trong khe. Hãy nhấp vào thanh RAM trong khay để lật lại, không ép ngược RAM SO-DIMM.',
    'That\'s the small touchpad (TP) connector. The wide keyboard ribbon goes in KB.': 'Đó là đầu nối nhỏ của touchpad (TP). Cáp bàn phím bản rộng cắm vào khe KB.',
    'That\'s the keyboard (KB) connector. The narrow touchpad ribbon goes in TP.': 'Đó là đầu nối bàn phím (KB). Cáp touchpad bản hẹp cắm vào khe TP.',
    'That\'s the battery connector. The display cable goes in the eDP socket at the back edge, near the hinge.': 'Đó là đầu nối pin. Cáp màn hình phải cắm vào socket eDP ở cạnh sau gần bản lề.',
    'That\'s the speaker header (SPK). The fan plugs into the header labelled FAN.': 'Đó là chân cắm loa (SPK). Quạt phải cắm vào chân có nhãn FAN.',
    'That\'s the battery connector. The fan plugs into the small header labelled FAN.': 'Đó là đầu nối pin. Quạt phải cắm vào chân nhỏ có nhãn FAN.',
    'That\'s the short E-key slot for the Wi-Fi card. An M.2 SSD is M-keyed and 80 mm long, so it goes in the M.2 SSD slot.': 'Đó là khe ngắn E-key dành cho card Wi-Fi. SSD M.2 dùng chuẩn M-key dài 80 mm nên phải lắp vào khe M.2 SSD.',
    'That slot already holds the SSD, and it\'s M-keyed. The Wi-Fi card is E-keyed and goes in the short WLAN slot.': 'Khe đó đã lắp SSD và là khe M-key. Card Wi-Fi dùng chuẩn E-key và lắp vào khe ngắn WLAN.',
    'Swapped! The black lead is MAIN and goes on the terminal marked MAIN (black ▲). With the leads swapped, Wi-Fi range and speed drop.': 'Bị nhầm dây! Dây đen là MAIN phải gắn vào chân MAIN (▲ đen). Gắn ngược sẽ làm yếu sóng và giảm tốc độ Wi-Fi.',
    'That terminal already has the MAIN lead. The white AUX lead goes on the terminal marked AUX.': 'Chân đó đã gắn dây MAIN. Dây trắng AUX gắn vào chân có nhãn AUX.',
    'That\'s the fan header. The speaker cable goes in SPK, at the front edge of the board.': 'Đó là chân cắm quạt. Cáp loa cắm vào chân SPK ở cạnh trước bo mạch.',
    'That\'s the battery connector. The speaker cable goes in the small SPK header.': 'Đó là đầu nối pin. Cáp loa cắm vào chân nhỏ SPK.',
    'That\'s the speaker header. The battery cable goes in the wide BATT connector.': 'Đó là chân cắm loa. Cáp pin cắm vào đầu nối rộng BATT.',
    'That\'s the fan header. The battery cable goes in the wide BATT connector.': 'Đó là chân cắm quạt. Cáp pin cắm vào đầu nối rộng BATT.',
    'This USB-C port has no ⚡ symbol, so it carries data only and won\'t charge the laptop. Use the port marked with the lightning bolt.': 'Cổng USB-C này không có biểu tượng ⚡ nên chỉ truyền dữ liệu và không sạc được. Hãy dùng cổng có biểu tượng tia sét.',
    'That\'s the HDMI video output.': 'Đó là cổng xuất hình ảnh HDMI.',
    'That\'s a USB-A data port. The adapter plugs into the USB-C port marked ⚡.': 'Đó là cổng dữ liệu USB-A. Bộ sạc cắm vào cổng USB-C có biểu tượng ⚡.',

    // =================== PHONE & TABLET ITEMS, PARTS & STEPS ===================
    'Tablet rear case': 'Vỏ lưng máy tính bảng',
    'Phone frame (mid-frame & back glass)': 'Khung điện thoại (khung sườn & kính lưng)',
    'Logic board': 'Bo mạch chủ (Logic board)',
    'Rear camera module': 'Cụm camera sau',
    'Rear camera flex': 'Cáp mềm camera sau',
    'Front camera': 'Camera trước',
    'Front camera flex': 'Cáp mềm camera trước',
    'USB-C charging port': 'Cổng sạc USB-C',
    'Charging port flex': 'Cáp mềm cổng sạc',
    'Speaker modules (pair)': 'Cặp cụm loa',
    'Loudspeaker': 'Loa ngoài',
    'Vibration motor': 'Mô-tơ rung',
    'Battery adhesive strips': 'Băng keo dán pin',
    'Battery (2-cell Li-ion)': 'Pin (Li-ion 2 cell)',
    'LCD panel': 'Tấm nền màn hình LCD',
    'LCD flex cable': 'Cáp mềm LCD',
    'Display assembly': 'Cụm màn hình',
    'Display flex cable': 'Cáp mềm màn hình',
    'Touch (digitizer) flex': 'Cáp mềm cảm ứng (digitizer)',
    'Connector shield plate': 'Tấm nẹp che đầu nối',
    'Shield screw, 1.2 mm': 'Ốc tấm nẹp, 1.2 mm',
    'Shield screw, 3.6 mm': 'Ốc tấm nẹp, 3.6 mm',
    'Front-glass adhesive': 'Keo dán mặt kính trước',
    'Display adhesive gasket': 'Ron keo dán màn hình',
    'Front glass (digitizer)': 'Mặt kính cảm ứng (digitizer)',
    'Digitizer flex cable': 'Cáp mềm cảm ứng',
    'SIM tray': 'Khay SIM',

    'Install the logic board & cameras': 'Lắp bo mạch chủ & camera',
    'Install the charging port & speakers': 'Lắp cổng sạc & loa',
    'Install the port, speaker & motor': 'Lắp cổng sạc, loa & mô-tơ rung',
    'Install the LCD & front glass': 'Lắp LCD & kính cảm ứng',
    'Fit the display': 'Lắp cụm màn hình',
    'Power on & test': 'Bật nguồn & kiểm tra',
    'Insert the SIM & test': 'Lắp SIM & kiểm tra',

    'Drag the wrist strap to the <b>GND</b> snap on the corner of the mat. A phone\'s logic board and cameras are easily damaged by static.': 'Kéo vòng tay chống tĩnh điện vào nút <b>GND</b> ở góc tấm lót. Bo mạch và camera điện thoại rất dễ hỏng vì tĩnh điện.',
    'Drag the wrist strap to the <b>GND</b> snap on the corner of the mat. A tablet\'s logic board and cameras are easily damaged by static.': 'Kéo vòng tay chống tĩnh điện vào nút <b>GND</b> ở góc tấm lót. Bo mạch và camera máy tính bảng rất dễ hỏng vì tĩnh điện.',
    'Lay the frame on the mat': 'Đặt khung điện thoại lên tấm lót',
    'Lay the rear case on the mat': 'Đặt vỏ lưng máy tính bảng lên tấm lót',
    'Drag the phone frame onto the antistatic mat, back down, so the empty inside faces you.': 'Kéo khung điện thoại lên tấm chống tĩnh điện, úp mặt lưng xuống để khoang bên trong hướng lên trên.',
    'Drag the tablet rear case onto the antistatic mat, back down, so the empty inside faces you.': 'Kéo vỏ lưng máy tính bảng lên tấm chống tĩnh điện, úp mặt lưng xuống để khoang bên trong hướng lên trên.',
    'Check that the phone is switched off, unplugged, and that the battery is not connected.': 'Kiểm tra chắc chắn điện thoại đã tắt nguồn, rút sạc và chưa kết nối pin.',
    'Check that the tablet is switched off, unplugged, and that the battery is not connected.': 'Kiểm tra chắc chắn máy tính bảng đã tắt nguồn, rút sạc và chưa kết nối pin.',
    'A lithium-ion battery can short-circuit and damage the board, or even catch fire, if it\'s connected while you work. When you take a phone apart, disconnect the battery first. When you put one together, connect it last.': 'Pin lithium-ion có thể gây chập hỏng mạch hoặc cháy nổ nếu đang kết nối khi sửa chữa. Khi tháo điện thoại hãy ngắt pin trước; khi lắp lại hãy cắm pin cuối cùng.',
    'A lithium-ion battery can short-circuit and damage the board, or even catch fire, if it\'s connected while you work. When you take a tablet apart, disconnect the battery first. When you put one together, connect it last.': 'Pin lithium-ion có thể gây chập hỏng mạch hoặc cháy nổ nếu đang kết nối khi sửa chữa. Khi tháo máy tính bảng hãy ngắt pin trước; khi lắp lại hãy cắm pin cuối cùng.',
    'Place the logic board': 'Đặt bo mạch chủ',
    'Drag the logic board into the top of the frame. Its screw holes line up with the posts in the frame.': 'Kéo bo mạch chủ vào phần trên của khung máy sao cho các lỗ ốc khớp với trụ ốc trên khung.',
    'Drag the logic board into the top of the case. Its screw holes line up with the posts in the case.': 'Kéo bo mạch chủ vào phần trên của vỏ máy sao cho các lỗ ốc khớp với trụ ốc trên vỏ.',
    'Secure the logic board': 'Cố định bo mạch chủ',
    'Click any screw to fasten all logic board screws. Phone screws are tiny and come in different lengths, so keep them in order.': 'Nhấp vào một con ốc để vặn chặt toàn bộ ốc bo mạch chủ. Ốc điện thoại rất nhỏ và khác độ dài nên cần sắp xếp theo đúng thứ tự.',
    'Click any screw to fasten all logic board screws. Tablet screws are tiny and come in different lengths, so keep them in order.': 'Nhấp vào một con ốc để vặn chặt toàn bộ ốc bo mạch chủ. Ốc máy tính bảng rất nhỏ và khác độ dài nên cần sắp xếp theo đúng thứ tự.',
    'Fit the rear camera module': 'Lắp cụm camera sau',
    'Drag the rear camera into its bay so the lenses sit over the camera window in the back.': 'Kéo cụm camera sau vào khoang sao cho các ống kính nằm đúng ô kính camera mặt lưng.',
    'Connect the rear camera': 'Kết nối cáp camera sau',
    'Press the camera flex onto the connector labelled <b>CAM</b>. Line the connector up and press it straight down with a fingertip or a plastic spudger until it clicks. Never use metal tools on these connectors.': 'Ấn cáp mềm camera vào đầu nối có nhãn <b>CAM</b>. Căn thẳng đầu nối rồi ấn thẳng xuống bằng đầu ngón tay hoặc que nhựa đến khi kêu tách. Không dùng dụng cụ kim loại.',
    'Fit the front camera': 'Lắp camera trước',
    'Drag the front camera into its slot at the top edge.': 'Kéo camera trước vào rãnh ở cạnh trên.',
    'Connect the front camera': 'Kết nối cáp camera trước',
    'Press the front camera flex onto the connector labelled <b>F-CAM</b>.': 'Ấn cáp mềm camera trước vào đầu nối có nhãn <b>F-CAM</b>.',
    'Fit the charging port': 'Lắp cổng sạc USB-C',
    'Drag the USB-C charging port into the bottom edge so the port lines up with the opening in the frame.': 'Kéo cụm cổng sạc USB-C vào cạnh dưới sao cho cổng khớp với lỗ mở trên khung.',
    'Secure the charging port': 'Cố định cổng sạc',
    'Fasten the charging port with its two screws.': 'Vặn hai ốc cố định cụm cổng sạc.',
    'Connect the charging port flex': 'Kết nối cáp mềm cổng sạc',
    'Its flex runs up the side to the logic board. Press it onto the connector labelled <b>PORT</b>.': 'Cáp mềm chạy dọc cạnh lên bo mạch chủ. Ấn vào đầu nối có nhãn <b>PORT</b>.',
    'Drag the speaker pair into the two bottom corners of the case.': 'Kéo cặp loa vào hai góc dưới của vỏ máy.',
    'Fit the loudspeaker': 'Lắp loa ngoài',
    'Drag the loudspeaker into the bottom-right corner of the frame.': 'Kéo loa ngoài vào góc dưới bên phải khung máy.',
    'Fit the vibration motor': 'Lắp mô-tơ rung',
    'Drag the vibration motor into the bottom-left corner. It makes contact through spring contacts, so there\'s no cable.': 'Kéo mô-tơ rung vào góc dưới bên trái. Linh kiện tiếp xúc qua chân lò xo nên không cần dây cáp.',
    'Apply the battery adhesive': 'Dán băng keo giữ pin',
    'Stick new adhesive pull-tab strips into the battery bay. The tabs let you pull the battery out later without prying it.': 'Dán các dải băng keo kéo mới vào khoang pin. Đầu kéo giúp tháo pin sau này mà không cần cạy.',
    'Lay the two-cell battery onto the adhesive and press it down gently. Don\'t connect it yet.': 'Đặt viên pin 2 cell lên lớp keo và ấn nhẹ xuống. Khoan kết nối đầu pin vội.',
    'Lay the battery onto the adhesive and press it down gently. Don\'t connect it yet.': 'Đặt viên pin lên lớp keo và ấn nhẹ xuống. Khoan kết nối đầu pin vội.',
    'Never bend, puncture or pry a lithium-ion battery with metal tools, and never install a swollen one.': 'Không bẻ cong, đâm thủng hay dùng dụng cụ kim loại cạy pin lithium-ion, và tuyệt đối không lắp pin bị phồng.',
    'Place the LCD panel': 'Đặt tấm nền LCD',
    'Lay the LCD panel into the case over the battery. Hold it by its edges and keep fingerprints off the face.': 'Đặt tấm nền LCD vào vỏ máy phía trên pin. Cầm ở các cạnh để tránh bám vân tay lên mặt màn hình.',
    'Connect the LCD': 'Kết nối cáp màn hình LCD',
    'Press the LCD flex onto the connector labelled <b>LCD</b>.': 'Ấn cáp mềm LCD vào đầu nối có nhãn <b>LCD</b>.',
    'Secure the LCD': 'Cố định tấm nền LCD',
    'Fasten the LCD with its four corner screws.': 'Vặn bốn con ốc góc cố định tấm nền LCD.',
    'Apply the front-glass adhesive': 'Dán keo viền mặt kính',
    'Lay new adhesive strips around the rim of the case. They hold the front glass on.': 'Dán dải keo mới quanh viền vỏ máy để giữ chặt mặt kính trước.',
    'Apply the display adhesive': 'Dán ron keo màn hình',
    'Lay a new adhesive gasket around the rim of the frame. It seals the phone against dust and water, so always replace it.': 'Dán ron keo mới quanh viền khung máy. Ron giúp kháng bụi và nước nên cần luôn thay mới.',
    'Lay out the front glass': 'Đặt mở mặt kính cảm ứng',
    'Place the front glass (digitizer) beside the tablet, face down, along its right-hand edge, like an open book.': 'Đặt mặt kính cảm ứng (digitizer) úp mặt xuống cạnh mép phải máy tính bảng như mở một quyển sách.',
    'Lay out the display': 'Đặt mở cụm màn hình',
    'Place the display beside the phone, face down, along its right-hand edge, like an open book. Its flex cables reach across to the board.': 'Đặt cụm màn hình úp mặt xuống cạnh mép phải điện thoại như mở sách để cáp mềm vươn tới bo mạch.',
    'Connect the digitizer': 'Kết nối cáp cảm ứng (digitizer)',
    'Press the digitizer flex onto the connector labelled <b>DIGI</b>. The digitizer is the touch layer.': 'Ấn cáp mềm cảm ứng vào đầu nối có nhãn <b>DIGI</b>.',
    'Connect the display flex': 'Kết nối cáp màn hình',
    'Press the display flex onto the connector labelled <b>DISP</b>. Line the connector up and press it straight down with a fingertip or a plastic spudger until it clicks. Never use metal tools on these connectors.': 'Ấn cáp mềm màn hình vào đầu nối có nhãn <b>DISP</b>. Căn thẳng đầu nối rồi ấn thẳng xuống bằng ngón tay hoặc que nhựa đến khi kêu tách. Không dùng dụng cụ kim loại.',
    'Connect the touch flex': 'Kết nối cáp cảm ứng',
    'Press the touch (digitizer) flex onto the connector labelled <b>TOUCH</b>.': 'Ấn cáp mềm cảm ứng vào đầu nối có nhãn <b>TOUCH</b>.',
    'With everything else connected, press the battery connector onto <b>BATT</b>.': 'Khi đã cắm xong toàn bộ cáp khác, ấn đầu nối pin vào chân <b>BATT</b>.',
    'Connect the battery last. When servicing, it\'s the first thing you disconnect.': 'Luôn kết nối pin cuối cùng. Khi sửa chữa, pin là thứ đầu tiên cần ngắt.',
    'Fit the connector shield': 'Lắp tấm nẹp che đầu nối',
    'Lay the metal shield plate over the connectors. It stops them working loose.': 'Đặt tấm nẹp kim loại phủ lên các đầu nối để giữ chúng không bị bung lỏng.',
    'Screw down the shield': 'Vặn ốc tấm nẹp',
    'Drag the correct screw onto the shield hole. Check the length first.': 'Kéo đúng con ốc phù hợp vào lỗ trên tấm nẹp. Hãy kiểm tra chiều dài ốc trước.',
    'Close the front glass': 'Đóng mặt kính trước',
    'Click the front glass to fold it over onto the case, then press around the edges so the adhesive bonds.': 'Nhấp vào mặt kính trước để gập đóng vào vỏ máy và ép đều quanh viền cho keo bám chặt.',
    'Close the display': 'Đóng cụm màn hình',
    'Click the display to fold it over onto the frame, then press around the edges so the adhesive bonds.': 'Nhấp vào cụm màn hình để gập đóng vào khung máy và ép đều quanh viền cho keo bám chặt.',
    'Insert the SIM tray': 'Lắp khay SIM',
    'Push the SIM tray into the slot on the left edge. The SIM sits in the tray with its <b>cut corner</b> matching the tray. Click the tray in the parts tray to flip it.': 'Đẩy khay SIM vào khe ở cạnh trái. Thẻ SIM đặt khớp theo <b>góc vát</b> trên khay. Nhấp vào khay SIM trong khay linh kiện để lật chiều.',
    'Power on': 'Bật nguồn',
    'Press the top button to switch the tablet on.': 'Nhấn nút nguồn ở cạnh trên để bật máy tính bảng.',
    'Press and hold the side button to switch the phone on.': 'Nhấn giữ nút nguồn bên cạnh để bật điện thoại.',
    'Run the self-test': 'Chạy tự kiểm tra',
    'Test the tablet': 'Kiểm tra máy tính bảng',
    'Test the phone': 'Kiểm tra điện thoại',
    'Check the touch screen, both cameras, the speakers and charging before you hand the tablet back.': 'Kiểm tra cảm ứng, cả hai camera, loa và sạc trước khi bàn giao máy tính bảng.',
    'Check the display, touch, both cameras, speaker, vibration, SIM and charging before you hand the phone back.': 'Kiểm tra màn hình, cảm ứng, hai camera, loa, rung, SIM và sạc trước khi bàn giao điện thoại.',

    // Mobile errors
    '⚡ ESD risk! Put on the antistatic wrist strap before handling the logic board, cameras or display.': '⚡ Nguy cơ tĩnh điện ESD! Hãy đeo vòng tay chống tĩnh điện trước khi chạm vào bo mạch chủ, camera hoặc màn hình.',
    'Stick the adhesive strips down first. Once the battery is in, you can\'t add them without prying it back out.': 'Hãy dán băng keo pin trước. Một khi đã đặt pin vào, bạn không thể dán thêm mà không cạy pin ra.',
    'Stop! That\'s the 3.6 mm screw. In this hole a long screw punches through the layers of the logic board ("long screw damage") and can kill the device. Use the 1.2 mm screw.': 'Dừng lại! Đó là ốc dài 3.6 mm. Ở lỗ này ốc dài sẽ đâm thủng các lớp mạch trên bo mạch chủ ("long screw damage") gây chết máy. Hãy dùng ốc 1.2 mm.',
    'The tray is upside down: the SIM would fall out or jam in the slot. Flip it so the cut corner of the SIM matches the tray.': 'Khay SIM đang bị ngược: thẻ SIM sẽ rơi ra hoặc kẹt trong khe. Hãy lật lại sao cho góc vát khớp với khay.',

    // SVG figure texts
    'Socket: Pin 1 ◣': 'Socket: Chân 1 ◣',
    'gold triangle, near corner.': 'tam giác vàng ở góc gần.',
    'gold triangle bottom-left.': 'tam giác vàng ở góc dưới trái.',
    'Match the CPU\'s triangle to it.': 'Căn trùng tam giác vàng trên CPU.',
    'notch': 'rãnh khuyết',
    'slot key': 'gờ khóa khe',
    'The key is off-centre: the notch must match it.': 'Gờ khóa nằm lệch tâm: rãnh RAM phải khớp đúng.',
    'Key sits left of centre: the notch must too.': 'Gờ khóa lệch về bên trái: rãnh RAM cũng phải vậy.',
    'Ribbon: gold contacts face DOWN': 'Cáp bẹ: mặt đồng hướng XUỐNG',
    'ZIF connector: pins face UP': 'Đầu ZIF: chân tiếp xúc hướng LÊN',
    'Open the latch first, close it after.': 'Mở lẫy trước khi cắm, đóng lại sau.',
    'Press-fit connector': 'Đầu nối dạng ép (Press-fit)',
    'Line it up, press straight down': 'Căn thẳng hàng, ấn thẳng xuống',
    'No metal tools, no rocking.': 'Không dùng kim loại, không lắc ngang.',
    '1.2 mm ✓ for shields': '1.2 mm ✓ dùng cho tấm nẹp',
    '3.6 mm ✗ long-screw damage': '3.6 mm ✗ gây thủng mạch!',
    'Compare lengths before every screw goes in.': 'Luôn so chiều dài ốc trước khi vặn.',
    'SIM: cut corner matches': 'SIM: căn khớp góc vát',
    'the tray, gold contacts down.': 'với khay, mặt đồng hướng xuống.',
  };

  // Build lowercase item lookup for dynamic phrases ("That's not where the <item> goes.")
  const ITEM_LOWER_VI = {};
  for (const [en, vi] of Object.entries(DICT_VI)) {
    ITEM_LOWER_VI[en.toLowerCase()] = vi;
  }

  function translateItemLower(enLower) {
    const key = enLower.trim().toLowerCase();
    return ITEM_LOWER_VI[key] || enLower;
  }

  function translateRegion(r) {
    return REGIONS_VI[r] || r;
  }

  function translateText(str, lang) {
    if (lang !== 'vi' || typeof str !== 'string' || !str) return str;
    if (Object.prototype.hasOwnProperty.call(DICT_VI, str)) return DICT_VI[str];

    const trimmed = str.trim();
    if (trimmed !== str && Object.prototype.hasOwnProperty.call(DICT_VI, trimmed)) {
      const lead = str.slice(0, str.indexOf(trimmed));
      const trail = str.slice(str.indexOf(trimmed) + trimmed.length);
      return lead + DICT_VI[trimmed] + trail;
    }

    let m;
    // Prefixed status toasts
    if ((m = str.match(/^✓ (.+)$/))) return '✓ ' + translateText(m[1], 'vi');
    if ((m = str.match(/^✗ (.+)$/))) return '✗ ' + translateText(m[1], 'vi');
    if ((m = str.match(/^⚠ Note: (.+)$/))) return '⚠ Lưu ý: ' + translateText(m[1], 'vi');

    // Step / part counters
    if ((m = str.match(/^Part (\d+) · Step (\d+) of (\d+)$/))) return `Phần ${m[1]} · Bước ${m[2]} / ${m[3]}`;
    if ((m = str.match(/^Part (\d+)$/))) return `Phần ${m[1]}`;
    if ((m = str.match(/^(\d+)\/(\d+) steps$/))) return `${m[1]}/${m[2]} bước`;
    if ((m = str.match(/^(\d+) \/ (\d+) done$/))) return `${m[1]} / ${m[2]} hoàn thành`;

    // Rotate / flip label in tray
    if ((m = str.match(/^↻ click to (rotate|flip)$/))) {
      return m[1] === 'rotate' ? '↻ nhấp để xoay' : '↻ nhấp để lật';
    }

    // Dynamic workflow feedback
    if ((m = str.match(/^Not now\. Current step: “(.+)”\.$/))) {
      return `Chưa đến bước này. Bước hiện tại: “${translateText(m[1], 'vi')}”.`;
    }
    if ((m = str.match(/^Out of order! The lab procedure says to do this first: “(.+)”\.$/))) {
      return `Sai thứ tự! Quy trình thực hành yêu cầu làm bước này trước: “${translateText(m[1], 'vi')}”.`;
    }
    if ((m = str.match(/^That's not where the (.+) goes\.$/))) {
      return `Đó không phải vị trí lắp ${translateItemLower(m[1])}.`;
    }
    if ((m = str.match(/^Drag the (.+) onto the bench\.$/))) {
      return `Hãy kéo ${translateItemLower(m[1])} vào bàn thực hành.`;
    }
    if ((m = str.match(/^Zoomed in: click or drag the (.+) onto the glowing (port|connector)\.$/))) {
      return `Đã phóng to: nhấp hoặc kéo ${translateItemLower(m[1])} vào ${m[2] === 'port' ? 'cổng' : 'đầu nối'} đang phát sáng.`;
    }
    if ((m = str.match(/^Those pins are (.+)\. Read the labels printed beside the header\.$/))) {
      return `Các chân đó là ${m[1]}. Hãy đọc kỹ nhãn in bên cạnh cụm chân cắm.`;
    }
    if ((m = str.match(/^Slot cover removed \((PCIe x16|PCIe x1) slot\)$/))) {
      return `Đã tháo nắp khe (khe ${m[1]})`;
    }
    if ((m = str.match(/^That's the (.+) connector\. The (.+) goes in the connector labelled (.+)\.$/))) {
      const whatVi = CONN_ITEMS_VI[m[2]] || translateItemLower(m[2]);
      return `Đó là đầu nối ${m[1]}. ${whatVi} phải cắm vào đầu nối có nhãn ${m[3]}.`;
    }

    // PSU voltage region prompt & error
    if ((m = str.match(/^This lab is in <b>(.+)<\/b>\. Click the red (slider on the back of the PSU|switch on the PSU) to toggle between 115 V and 230 V, then confirm\.$/))) {
      return `Bài thực hành này đặt tại <b>${translateRegion(m[1])}</b>. Nhấp vào công tắc màu đỏ trên bộ nguồn để chuyển giữa 115 V và 230 V, sau đó bấm xác nhận.`;
    }
    if ((m = str.match(/^Wrong voltage! (.+) uses (220–240 V|100–127 V) mains\. (A PSU set to 115 V on 230 V mains can be destroyed\.|A PSU set to 230 V on 115 V mains may not power on\.)$/))) {
      const warn = m[3].startsWith('A PSU set to 115 V')
        ? 'Bộ nguồn đặt ở 115 V khi cắm vào điện 230 V có thể bị cháy hỏng.'
        : 'Bộ nguồn đặt ở 230 V khi cắm vào điện 115 V có thể không bật lên được.';
      return `Sai điện áp! ${translateRegion(m[1])} sử dụng lưới điện ${m[2]}. ${warn}`;
    }

    // Best score & result summary
    if ((m = str.match(/^Challenge best: (\d+) pts in (.+)$/))) {
      return `Kỷ lục Thử thách: ${m[1]} điểm trong ${m[2]}`;
    }
    if ((m = str.match(/^Mode: (practice|challenge)\.(?: (🎉 New best score!)| Best: (\d+) in (.+)\.)?$/))) {
      const modeVi = m[1] === 'practice' ? 'Thực hành' : 'Thử thách';
      let out = `Chế độ: ${modeVi}.`;
      if (m[2]) out += ' 🎉 Kỷ lục mới!';
      else if (m[3]) out += ` Kỷ lục: ${m[3]} điểm trong ${m[4]}.`;
      return out;
    }
    if ((m = str.match(/^Score: <b>(\d+)<\/b> · Mistakes: <b>(\d+)<\/b> · Time: <b>(.+)<\/b>$/))) {
      return `Điểm: <b>${m[1]}</b> · Lỗi: <b>${m[2]}</b> · Thời gian: <b>${m[3]}</b>`;
    }

    return str;
  }

  function translateSvg(svgHtml, lang) {
    if (lang !== 'vi' || typeof svgHtml !== 'string') return svgHtml;
    return svgHtml.replace(/(<text[^>]*>)([^<]+)(<\/text>)/g, (_, open, txt, close) => {
      return open + translateText(txt, 'vi') + close;
    });
  }

  // Runtime state (browser-safe; no-ops in Node.js test env)
  let currentLang = 'en';
  const listeners = new Set();

  function detectInitialLang() {
    try {
      const saved = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      if (saved === 'vi' || saved === 'en') return saved;
      const nav = root.navigator && (root.navigator.language || (root.navigator.languages && root.navigator.languages[0]));
      if (nav && String(nav).toLowerCase().startsWith('vi')) return 'vi';
    } catch (e) {}
    return 'en';
  }

  function getLang() {
    return currentLang;
  }

  function tr(str) {
    return translateText(str, currentLang);
  }

  function trSvg(svgHtml) {
    return translateSvg(svgHtml, currentLang);
  }

  function swapText(el, useHtml) {
    if (!el) return;
    if (useHtml) {
      if (el.dataset.i18nEnHtml === undefined) el.dataset.i18nEnHtml = el.innerHTML;
      const en = el.dataset.i18nEnHtml;
      el.innerHTML = currentLang === 'vi' ? translateText(en, 'vi') : en;
    } else {
      if (el.dataset.i18nEn === undefined) el.dataset.i18nEn = el.textContent;
      const en = el.dataset.i18nEn;
      el.textContent = currentLang === 'vi' ? translateText(en, 'vi') : en;
    }
  }

  function swapTitle(el) {
    if (!el) return;
    if (el.dataset.i18nTitle === undefined && el.getAttribute('title')) {
      el.dataset.i18nTitle = el.getAttribute('title');
    }
    if (el.dataset.i18nTitle !== undefined) {
      const en = el.dataset.i18nTitle;
      el.setAttribute('title', currentLang === 'vi' ? translateText(en, 'vi') : en);
    }
  }

  function updateToggleButtons() {
    if (typeof document === 'undefined') return;
    const hdrBtn = document.getElementById('bLang');
    if (hdrBtn) {
      hdrBtn.innerHTML = currentLang === 'vi'
        ? '🌐 <b>VI</b><span class="lang-sep">/</span>EN'
        : '🌐 <b>EN</b><span class="lang-sep">/</span>VI';
      hdrBtn.setAttribute('aria-label', currentLang === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese');
      swapTitle(hdrBtn);
    }
    document.querySelectorAll('.lang-seg button[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  }

  function applyDomI18n() {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = currentLang;

    // Document title
    if (!document.documentElement.dataset.enTitle) {
      document.documentElement.dataset.enTitle = document.title;
    }
    const enDocTitle = document.documentElement.dataset.enTitle;
    document.title = currentLang === 'vi' ? translateText(enDocTitle, 'vi') : enDocTitle;

    // Header static stats & buttons
    document.querySelectorAll('header .stat small').forEach(el => swapText(el, false));
    document.querySelectorAll('header button[title], header a.btn[title], #bView[title]').forEach(swapTitle);
    document.querySelectorAll('header a.btn[href="2d/index.html"], header a.btn[href="../index.html"]').forEach(el => swapText(el, true));
    document.querySelectorAll('header button .bt, header a.btn:not([href="2d/index.html"]):not([href="../index.html"]) .bt, #bView .bt').forEach(el => swapText(el, false));

    // Grounded badge before game starts
    const hg = document.getElementById('hGround');
    if (hg && (hg.textContent === '⚡ Not grounded' || hg.textContent === '⚡ Chưa nối đất' || hg.textContent === '⚡ Grounded' || hg.textContent === '⚡ Đã nối đất')) {
      const grounded = hg.classList.contains('grounded');
      hg.textContent = tr(grounded ? '⚡ Grounded' : '⚡ Not grounded');
    }

    // Sidebar headings & stage view helper
    document.querySelectorAll('#trayWrap h2, #procWrap h2, .viewhelp .vh-mouse, .viewhelp .vh-touch').forEach(el => swapText(el, false));

    // Start modal
    const startO = document.getElementById('startO');
    if (startO) {
      startO.querySelectorAll('h2, .modal > p:not(#bestTxt), li, summary, .faq h3, .faq p:not(:has(a)), .faq a, .mode b, .mode span').forEach(el => {
        const useHtml = el.tagName === 'H2' || el.tagName === 'P' || el.tagName === 'LI';
        swapText(el, useHtml);
      });
    }

    // End modal static labels & buttons
    const endO = document.getElementById('endO');
    if (endO) {
      endO.querySelectorAll('.results small, .row button, .row a.btn').forEach(el => swapText(el, false));
    }

    // About modal
    const aboutO = document.getElementById('aboutO');
    if (aboutO) {
      aboutO.querySelectorAll('h2, p, .row button').forEach(el => {
        const useHtml = el.tagName === 'H2' || el.tagName === 'P';
        swapText(el, useHtml);
      });
    }

    updateToggleButtons();
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'vi') return;
    currentLang = lang;
    try {
      if (root.localStorage) root.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    applyDomI18n();
    listeners.forEach(cb => {
      try { cb(lang); } catch (e) {}
    });
  }

  function toggleLang() {
    setLang(currentLang === 'vi' ? 'en' : 'vi');
  }

  function onLangChange(cb) {
    if (typeof cb === 'function') listeners.add(cb);
  }

  function mount() {
    if (typeof document === 'undefined') return;
    currentLang = detectInitialLang();

    // Wire header language button
    const hdrBtn = document.getElementById('bLang');
    if (hdrBtn && !hdrBtn.dataset.wired) {
      hdrBtn.dataset.wired = '1';
      hdrBtn.addEventListener('click', toggleLang);
    }

    // Inject segmented EN | Tiếng Việt toggle into Start modal for immediate discoverability
    const startModal = document.querySelector('#startO .modal');
    if (startModal && !startModal.querySelector('.lang-seg')) {
      const seg = document.createElement('div');
      seg.className = 'lang-seg';
      seg.setAttribute('role', 'group');
      seg.setAttribute('aria-label', 'Language');
      seg.innerHTML = '<button type="button" data-lang="en">EN · English</button><button type="button" data-lang="vi">VI · Tiếng Việt</button>';
      seg.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => setLang(b.dataset.lang));
      });
      startModal.insertBefore(seg, startModal.firstChild);
    }

    applyDomI18n();
  }

  const api = {
    getLang,
    setLang,
    toggleLang,
    onLangChange,
    tr,
    trSvg,
    translateText,
    translateSvg,
    applyDomI18n,
    mount,
    DICT_VI,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.I18N = api;
    root.tr = tr;
    root.trSvg = trSvg;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
      } else {
        mount();
      }
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
