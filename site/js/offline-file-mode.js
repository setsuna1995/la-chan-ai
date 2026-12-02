(function () {
  'use strict';
  if (window.location.protocol !== 'file:') return;

  const EMBEDDED_QA = [{"id": "nuoc-vui-1", "typeId": "nuoc-vui", "category": "nhan-dien", "keywords": ["nuoc vui", "nuoc suong", "nuoc khoai", "nuoc dau", "siro"], "question": "Ma túy nước vui (nước sướng, nước khoái) là gì và vì sao nguy hiểm?", "signs": "Thường ở dạng bột hòa tan hoặc sirô nhiều vị trái cây như nho, xoài, dâu để pha nước ngọt, nước tăng lực; bao bì sặc sỡ nhưng không có tem phụ tiếng Việt.", "action": "Bạn đừng nếm thử dù được rủ uống cho vui. Hãy giữ khoảng cách và báo thầy cô, bố mẹ hoặc gọi đường dây nóng 0769.04.04.04 nếu thấy có người mời chào quanh trường.", "reviewed": true}, {"id": "nuoc-vui-2", "typeId": "nuoc-vui", "category": "nhan-dien", "keywords": ["uong nham nuoc vui", "choang sau khi uong nuoc la", "nuoc vui gay me"], "question": "Bạn bè uống chai nước lạ giống nước vui rồi chóng mặt thì xử trí thế nào?", "signs": "Người uống có thể lờ đờ, buồn nôn, tim đập nhanh, nói sảng hoặc mất thăng bằng rất nhanh.", "action": "Bạn gọi ngay thầy cô, nhân viên y tế trường hoặc người lớn gần nhất để đưa đi cấp cứu, đồng thời giữ lại vỏ chai cho bác sĩ kiểm tra.", "reviewed": true}, {"id": "nuoc-bien-1", "typeId": "nuoc-bien-ghb", "category": "nhan-dien", "keywords": ["nuoc bien", "ghb", "gamma hydroxybutyrate", "thuoc me nuoc"], "question": "Ma túy nước biển (GHB) là chất gì và gây hại thế nào?", "signs": "Là hợp chất ức chế thần kinh trung ương dưới dạng chất lỏng không màu hoặc viên nén, dễ bị pha lén vào đồ uống.", "action": "Khi GHB vào cơ thể có thể gây kích động cực độ, dẫn tới hành vi bạo lực hoặc mất ý thức. Bạn tuyệt đối không uống nước đã mở nắp do người lạ mời.", "reviewed": true}, {"id": "nuoc-xoai-1", "typeId": "nuoc-vui", "category": "nhan-dien", "keywords": ["nuoc xoai", "crispy fruit", "mango", "bot trai cay", "nuoc ep xoai la"], "question": "Gói nước xoài hay Crispy Fruit bán trên mạng có phải nước trái cây bình thường không?", "signs": "Gói bột in hình xoài hoặc nho bắt mắt nhưng không bán ở siêu thị uy tín, giá cao bất thường và không rõ nhà sản xuất.", "action": "Bạn không mua, không nhận dùng thử và không chia sẻ link bán các gói bột trôi nổi này cho bạn bè.", "reviewed": true}, {"id": "nuoc-xoai-2", "typeId": "nuoc-vui", "category": "nhan-dien", "keywords": ["goi bot pha nuoc mango", "nuoc xoai pha nuoc ngot", "nuoc trai cay chill"], "question": "Thấy bạn lấy gói bột chữ Mango pha vào nước ngọt để mời cả nhóm thì nên làm gì?", "signs": "Bột hòa tan đổi màu nước nhanh, mùi thơm gắt và người mời nói uống vào sẽ rất phiêu hoặc tỉnh táo.", "action": "Bạn từ chối dứt khoát, khuyên cả nhóm không uống và báo thầy cô chủ nhiệm nếu sự việc diễn ra gần lớp học.", "reviewed": true}, {"id": "co-my-1", "typeId": "can-sa-tong-hop", "category": "nhan-dien", "keywords": ["co my", "tobaco", "can sa tong hop", "k2", "spice", "thao moc hut"], "question": "Cỏ Mỹ, K2 hay cần sa tổng hợp có gây nghiện không?", "signs": "Hóa chất tổng hợp tác dụng tương tự hoạt chất gây ảo giác (THC) phun tẩm lên thảo mộc khô đóng túi zip rực rỡ; khi đốt có mùi hắc hóa chất.", "action": "Cần sa tổng hợp gây hoang tưởng, ảo giác, co giật và có thể dẫn tới tử vong. Bạn tuyệt đối không hút thử dù chỉ một hơi và báo người lớn khi phát hiện.", "reviewed": true}, {"id": "co-my-2", "typeId": "can-sa-tong-hop", "category": "nhan-dien", "keywords": ["ban hut co my", "bi ao giac khi hut thao moc", "mui co my"], "question": "Người hút cỏ Mỹ hoặc cần sa tổng hợp thường có biểu hiện gì bất thường?", "signs": "Mắt đỏ ngầu, tim đập dồn dập, cười nói vô cớ, hoảng loạn hoặc co giật ngay sau khi hút.", "action": "Bạn không đứng gần hít khói thụ động, gọi ngay người lớn hoặc cơ sở y tế hỗ trợ nếu thấy bạn mình có dấu hiệu kích động.", "reviewed": true}, {"id": "banh-luoi-1", "typeId": "banh-luoi", "category": "nhan-dien", "keywords": ["banh luoi", "lazy cakes", "banh can sa", "banh brownie la", "banh ngot la"], "question": "Bánh lười (Lazy Cakes) khác gì bánh ngọt thông thường?", "signs": "Bánh ngọt mùi chocolate và vị nho khô nhưng có tẩm cần sa; bao bì in chữ Lazy Cakes hoặc nhãn nước ngoài lạ, rao bán lén giúp ngủ ngon.", "action": "Bạn không ăn bánh không rõ nguồn gốc do người lạ hoặc bạn trên mạng gửi tặng. Hãy hỏi bố mẹ hoặc thầy cô nếu nghi ngờ.", "reviewed": true}, {"id": "banh-luoi-2", "typeId": "banh-luoi", "category": "nhan-dien", "keywords": ["an banh buon ngu met la", "banh ngot gay ao giac", "banh tron can sa"], "question": "Vì sao người ăn phải bánh lười hay bị mệt lả và ảo giác?", "signs": "Tinh chất cần sa trong bánh ngấm nhanh vào máu, khiến người ăn có cảm giác phê, hưng phấn, ảo giác rồi mệt lả hoặc khó thở.", "action": "Nếu thấy ai ăn bánh lạ rồi lịm dần, bạn cần báo ngay người lớn hoặc gọi cấp cứu y tế, đừng để người đó ngủ một mình.", "reviewed": true}, {"id": "pod-chill-1", "typeId": "etomidate", "category": "nhan-dien", "keywords": ["pod chill", "etomidate", "thuoc la dien tu", "vape chill", "pod khong mui", "tinh dau chill"], "question": "Pod chill hay tinh dầu thuốc lá điện tử chứa Etomidate nguy hiểm thế nào?", "signs": "Hoạt chất gây mê đường tĩnh mạch trong y khoa bị đưa ra ngoài pha vào tinh dầu pod; thiết bị giống cây bút, thỏi son hay USB.", "action": "Bạn đừng tin lời quảng cáo không mùi, không nghiện. Etomidate tác động trực tiếp lên hệ thần kinh trung ương, gây sốc và co giật, hãy tránh xa hoàn toàn.", "reviewed": true}, {"id": "pod-chill-2", "typeId": "etomidate", "category": "nhan-dien", "keywords": ["hut pod bi co giat", "ban ru hut pod chill", "dau pod gia re"], "question": "Thấy bạn hút pod xong bị cứng đờ tay chân hoặc ngất xỉu thì phải làm sao?", "signs": "Người hút đột ngột sùi bọt mép, co giật, mắt trợn ngược hoặc ngã khuỵu xuống sàn sau vài hơi.", "action": "Bạn đặt bạn nằm nghiêng ở nơi thoáng, kêu gọi thầy cô và y tế trường lập tức, không tự ý cho uống nước hay bỏ mặc bạn.", "reviewed": true}, {"id": "thuoc-la-chill-1", "typeId": "can-sa-tong-hop", "category": "nhan-dien", "keywords": ["thuoc la chill", "fresh bomb", "dieu thuoc la la", "thuoc la cuoi"], "question": "Thuốc lá chill là gì và khác thuốc lá thường ở điểm nào?", "signs": "Điếu thuốc có mùi thơm ngọt nhân tạo hoặc mùi hóa chất hắc, bao thuốc in hình bắt mắt với giá cao bất thường.", "action": "Bạn tuyệt đối không hút thử dù bị khích bác. Thuốc lá chill tẩm ma túy tổng hợp gây nghiện và loạn thần rất nhanh.", "reviewed": true}, {"id": "thuoc-la-chill-2", "typeId": "can-sa-tong-hop", "category": "tinh-huong", "keywords": ["ban moi dieu thuoc chill", "thuoc la tam ma tuy", "hut dieu thuoc bi choang"], "question": "Nếu bạn cùng bàn rủ ra góc sân thử một điếu thuốc lá lạ thì mình nên nói gì?", "signs": "Điếu thuốc được giấu kỹ, người mời nói chỉ thử cho biết cảm giác thư giãn chứ không sao đâu.", "action": "Bạn từ chối thẳng và rời đi ngay, đồng thời nhắc nhẹ bạn mình về nguy cơ chứa chất cấm hoặc báo thầy cô để giúp bạn kịp thời.", "reviewed": true}, {"id": "ca-phe-1", "typeId": null, "category": "nhan-dien", "keywords": ["white coffee", "ca phe trang", "goi ca phe la", "coffee house ma tuy"], "question": "Gói cà phê hòa tan White Coffee cảnh báo ma túy trông như thế nào?", "signs": "Bao bì giống hệt gói cà phê hòa tan thông thường nhưng bán qua tay, hội nhóm kín thay vì siêu thị hay tạp hóa uy tín.", "action": "Bạn chỉ uống cà phê do gia đình chuẩn bị hoặc mua tại cửa hàng rõ nguồn gốc, đừng uống gói cà phê lạ người khác pha sẵn.", "reviewed": true}, {"id": "ca-phe-2", "typeId": null, "category": "nhan-dien", "keywords": ["uong ca phe goi bi ao giac", "ca phe pha ma tuy", "ca phe chali"], "question": "Tại sao gói cà phê giả danh lại nguy hiểm hơn cả cà phê thường?", "signs": "Bên trong trộn nhiều loại ma túy tổng hợp như thuốc lắc (MDMA), Ketamine, Methamphetamine khiến người uống bị sốc rất nhanh.", "action": "Không thử, không tò mò pha uống. Nếu lỡ uống thấy tim đập loạn hoặc hoa mắt, bạn phải báo người lớn đưa đi khám ngay.", "reviewed": true}, {"id": "tra-ca-phe-meth-1", "typeId": "methamphetamine", "category": "nhan-dien", "keywords": ["tra giam can", "dong trung ha thao gia", "tra chali", "ca phe meth", "tra tinh tao"], "question": "Trà giảm cân hay gói đông trùng hạ thảo rao bán trôi nổi có nguy cơ gì?", "signs": "Quảng cáo giảm cân siêu tốc hoặc thức khuya ôn thi không mệt, bao bì thiếu số đăng ký của cơ quan y tế.", "action": "Bạn không tự mua trà giảm cân hay nước tăng lực lạ qua mạng. Hãy trao đổi với bố mẹ nếu muốn chăm sóc sức khỏe.", "reviewed": true}, {"id": "tra-ca-phe-meth-2", "typeId": "methamphetamine", "category": "nhan-dien", "keywords": ["tra on thi khong buon ngu", "tra chong buon ngu la", "nuoc tang luc la"], "question": "Có loại trà nào giúp thức đêm ôn thi mà người bán bảo uống là tỉnh ngay không?", "signs": "Sản phẩm dạng gói bột không nhãn tiếng Việt, hứa hẹn tỉnh táo tức thì và không cần ngủ suốt nhiều ngày.", "action": "Bạn đừng dùng vì sản phẩm đó có thể pha chất kích thích như Methamphetamine gây suy kiệt và loạn thần.", "reviewed": true}, {"id": "happy-5-1", "typeId": null, "category": "nhan-dien", "keywords": ["happy 5", "erimin", "erimin 5", "lavol", "thuoc so 5", "thuoc ngu la"], "question": "Viên thuốc có tên Happy 5 hay Erimin 5 là thuốc gì?", "signs": "Viên nén nhỏ thường dập số 5 hoặc bọc vỉ chữ nước ngoài, bị chào mời như thuốc ngủ hay thuốc giảm căng thẳng.", "action": "Đây là chất hướng thần Nimetazepam bị kiểm soát nghiêm ngặt. Bạn không bao giờ tự uống thuốc không có đơn bác sĩ và sự đồng ý của bố mẹ.", "reviewed": true}, {"id": "happy-5-2", "typeId": null, "category": "tinh-huong", "keywords": ["ban cho vien thuoc giam stress", "vien thuoc ngu khong don", "thuoc an than la"], "question": "Đang căng thẳng trước kỳ thi mà được bạn đưa cho viên thuốc lạ bảo uống cho dễ ngủ thì sao?", "signs": "Viên thuốc tách rời khỏi hộp, không có nhãn hiệu hay hướng dẫn sử dụng, được giới thiệu giúp bình tĩnh ngay.", "action": "Bạn từ chối ngay và tâm sự với bố mẹ, thầy cô hoặc chuyên viên tâm lý trường để được hỗ trợ lành mạnh.", "reviewed": true}, {"id": "cbd-gia-1", "typeId": "can-sa-tong-hop", "category": "nhan-dien", "keywords": ["cbd", "tinh dau cbd", "lo nho giot cbd", "cbd thien nhien"], "question": "Tinh dầu cần sa (CBD) quảng cáo chiết xuất thiên nhiên có vô hại như lời đồn không?", "signs": "Lọ nhỏ giọt tối màu bán lén qua mạng xã hội với lời khẳng định không gây nghiện và không lên kết quả xét nghiệm.", "action": "Nhiều mẫu tinh dầu cần sa (CBD) trôi nổi bị giám định có chứa cần sa tổng hợp. Bạn tuyệt đối không mua dùng hoặc nhỏ vào đồ uống.", "reviewed": true}, {"id": "cbd-gia-2", "typeId": "can-sa-tong-hop", "category": "tinh-huong", "keywords": ["nho tinh dau vao nuoc ngot", "tinh dau nho mieng", "ong hut tinh dau"], "question": "Thấy người khác nhỏ giọt tinh dầu từ lọ tối màu vào nước ngọt rồi mời uống thì mình làm gì?", "signs": "Lọ không tem nhãn, người pha che giấu thao tác hoặc nói đây chỉ là hương liệu cho thơm nước.", "action": "Bạn không uống ly nước đó, viện cớ rời khỏi chỗ ngồi và báo người lớn tin cậy nếu thấy có dấu hiệu dụ dỗ.", "reviewed": true}, {"id": "tem-giay-1", "typeId": "lsd", "category": "nhan-dien", "keywords": ["tem giay", "bua luoi", "tem thu", "lsd", "mieng dan luoi", "keo dan"], "question": "Tem giấy, bùa lưỡi (LSD) là gì mà lại trông giống miếng dán đồ chơi?", "signs": "Mảnh giấy nhỏ khoảng 1,5 cm x 1,5 cm có hình ảnh sặc sỡ; LSD tan trong miệng, tác động qua lưỡi và ảnh hưởng trực tiếp đến não khoảng 3 giờ.", "action": "Tem giấy tẩm chất gây ảo giác cực mạnh. Bạn tuyệt đối không chạm vào hay đặt lên lưỡi và báo ngay cho thầy cô.", "reviewed": true}, {"id": "tem-giay-2", "typeId": "lsd", "category": "tinh-huong", "keywords": ["hinh dan nho ngam luoi", "mieng giay hoat hinh la", "tem thu gay ao giac"], "question": "Nếu thấy mảnh giấy in hình hoạt hình giống tem giấy rơi ở khu vực cổng trường thì làm gì?", "signs": "Tờ giấy chia nhiều ô vuông nhỏ xíu bọc trong túi nilon hoặc giấy bạc, không giống tem bưu chính bình thường.", "action": "Bạn không cầm trực tiếp bằng tay trần và không ngậm thử, hãy gọi bảo vệ trường hoặc thầy cô đến kiểm tra xử lý.", "reviewed": true}, {"id": "keo-deo-1", "typeId": null, "category": "nhan-dien", "keywords": ["keo gau", "keo deo", "keo nguoi", "keo dang", "keo thc", "keo vui"], "question": "Kẹo gấu, kẹo dẻo hoặc kẹo lạ không nhãn mác có nguy cơ chứa ma túy không?", "signs": "Kẹo dẻo màu sắc sặc sỡ đựng trong túi zip trơn hoặc bao bì có ký hiệu nhỏ như hoạt chất cần sa (THC), \"cannabis\".", "action": "Bạn không ăn kẹo lạ từ người không quen biết hay hàng rong không rõ nguồn gốc, hãy đưa cho bố mẹ kiểm tra nếu được tặng.", "reviewed": true}, {"id": "keo-deo-2", "typeId": null, "category": "nhan-dien", "keywords": ["keo deo hinh gau", "keo ngam la", "keo an vat co mui hac"], "question": "Kẹo dẻo chứa ma túy có mùi vị khác kẹo thường không?", "signs": "Một số viên có vị hơi đắng hoặc mùi hắc lạ, nhưng nhiều loại được tẩm hương trái cây ngọt gắt để che lấp hoàn toàn.", "action": "Không thể phân biệt chỉ bằng mắt hay nếm thử. Bạn chỉ ăn bánh kẹo có bao bì nguyên vẹn và nguồn gốc rõ ràng.", "reviewed": true}, {"id": "so-co-la-1", "typeId": null, "category": "nhan-dien", "keywords": ["so co la", "socola", "chocolate", "chill max", "socola bay", "tom and jerry"], "question": "Thanh sô-cô-la Chill Max hay sô-cô-la bay rao bán trên mạng có phải đồ ăn vặt không?", "signs": "Thanh sô-cô-la bọc giấy bạc in chữ Chill Max hoặc hình hoạt hình lạ, bán kín trên mạng với giá rất cao.", "action": "Đây là chiêu trò ngụy trang ma túy rất phổ biến. Bạn không mua, không ăn thử và báo cho người lớn nếu thấy bạn bè truyền tay.", "reviewed": true}, {"id": "so-co-la-2", "typeId": null, "category": "tinh-huong", "keywords": ["ban tang so co la la", "socola khong nhan", "an socola bi choang"], "question": "Được người quen trên mạng hẹn gặp tặng thanh sô-cô-la bọc giấy bạc trơn thì xử trí sao?", "signs": "Sản phẩm không có hạn sử dụng, không tem nhập khẩu, người tặng nhấn mạnh ăn xong sẽ thấy lâng lâng dễ chịu.", "action": "Bạn từ chối nhận và không đi gặp riêng người lạ quen qua mạng. Hãy báo ngay cho bố mẹ biết sự việc.", "reviewed": true}, {"id": "nam-thuc-than-1", "typeId": "nam-psilocybe", "category": "nhan-dien", "keywords": ["nam thuc than", "nam ao giac", "nam ma thuat", "magic mushroom", "psilocybin", "nam psilocybe"], "question": "Nấm Psilocybe (nấm thức thần, nấm ma thuật) là gì và nguy hiểm ra sao?", "signs": "Ma túy tự nhiên có hoạt chất psilocybin, tồn tại dạng nấm khô hoặc tươi; thân mảnh mũ chóp màu nâu vàng khi khô, thịt nấm ngả xanh lam khi cắt.", "action": "Loại nấm này gây trạng thái ảo giác, thay đổi cảm xúc và nhận thức thời gian, không gian. Bạn không tò mò thử ăn hay uống trà nấm lạ.", "reviewed": true}, {"id": "nam-thuc-than-2", "typeId": "nam-psilocybe", "category": "nhan-dien", "keywords": ["nam kho ham tra", "nam gay trip", "bad trip", "nam la trong tui"], "question": "Người bán nói ăn nấm khô để trải nghiệm cảm giác kỳ ảo có nguy hiểm không?", "signs": "Dùng từ lóng như đi trip hoặc mở rộng tâm trí để che giấu tác hại gây hoảng loạn và mất kiểm soát hành vi.", "action": "Những cơn hoảng loạn do nấm gây ra có thể kéo dài và dẫn tới hành động tự làm hại bản thân. Bạn phải tránh xa và cảnh báo bạn bè.", "reviewed": true}, {"id": "bot-hoa-qua-1", "typeId": "mdma", "category": "nhan-dien", "keywords": ["bot hoa qua", "bot trai cay", "bot mdma", "thuoc lac bot", "bot pha nuoc"], "question": "Bột nước trái cây pha thuốc lắc (MDMA) trông giống gói bột giải khát bình thường đến mức nào?", "signs": "Đóng thành gói nhỏ mùi dâu, cam, nho dễ tan trong nước lạnh nhưng bao bì in nhòe, không có ngày sản xuất chuẩn.", "action": "Bạn không pha uống các gói bột không rõ xuất xứ do người lạ đưa tại quán ăn, quán karaoke hay tiệc sinh nhật.", "reviewed": true}, {"id": "bot-hoa-qua-2", "typeId": "mdma", "category": "nhan-dien", "keywords": ["keo lac", "thuoc lac", "mdma", "bot trang vi ngot"], "question": "Nếu vô tình uống nước pha bột thuốc lắc (MDMA) thì cơ thể phản ứng ra sao?", "signs": "Cơ thể nóng bừng đột ngột, vã mồ hôi, nghiến chặt răng, khát nước dữ dội và tim đập rất nhanh.", "action": "Bạn báo ngay cho người lớn xung quanh để đưa đi cấp cứu kịp thời và thông báo rõ vừa uống loại nước nghi vấn gì.", "reviewed": true}, {"id": "tra-sua-pha-1", "typeId": null, "category": "tinh-huong", "keywords": ["tra sua", "tra sua la", "nuoc ngot mo nap", "ly nuoc de quen", "tra sua pha"], "question": "Ly trà sữa đã mở nắp hoặc không rõ người mua có nên uống không?", "signs": "Nắp ly bị bóc màng bọc, chai nước mất vòng niêm phong hoặc để ngoài tầm mắt trong thời gian dài.", "action": "Bạn bỏ qua ly nước đó ngay, chỉ uống đồ còn nguyên tem niêm phong và do chính mình hoặc người thân đáng tin mua về.", "reviewed": true}, {"id": "tra-sua-pha-2", "typeId": null, "category": "tinh-huong", "keywords": ["nguoi la moi tra sua", "shipper la tang tra sua", "ly tra sua mien phi"], "question": "Có người lạ ngoài cổng trường tặng miễn phí trà sữa hoặc nước ngọt thì xử lý thế nào?", "signs": "Đồ uống đựng trong ly nhựa không thương hiệu rõ ràng, người tặng hỏi thăm chuyện riêng hoặc giục uống ngay tại chỗ.", "action": "Bạn lịch sự từ chối, không cầm đồ uống từ người lạ và báo ngay cho bảo vệ trường hoặc thầy cô.", "reviewed": true}, {"id": "ketamine-1", "typeId": "ketamine", "category": "nhan-dien", "keywords": ["ketamine", "ke", "bot trang pha nuoc", "nuoc ngot co can", "sting pha ke"], "question": "Ketamine là gì và khi pha vào nước ngọt có ga có dễ nhận ra không?", "signs": "Ketamine là ma túy gây mê, làm giảm đau, gây mất trí nhớ ngắn hạn; dạng bột trắng tan nhanh trong nước có ga, để lại chút cặn mịn hoặc vị hơi đắng.", "action": "Chất này gây hoang tưởng rất mạnh, rối loạn thị giác và mất định hướng. Bạn đừng rời mắt khỏi ly nước của mình khi đi tụ tập đông người.", "reviewed": true}, {"id": "ketamine-2", "typeId": "ketamine", "category": "nhan-dien", "keywords": ["uong nuoc bi te chan tay", "mat kiem soat van dong", "ke pha coca"], "question": "Dấu hiệu sớm khi nghi có người lén bỏ Ketamine vào đồ uống là gì?", "signs": "Tay chân đột nhiên nặng trĩu, tê cứng, mắt mờ, nói ngọng hoặc cảm giác mất định hướng không gian, thời gian.", "action": "Bạn nhờ ngay bạn thân đi cùng dìu ra chỗ sáng, gọi bố mẹ hoặc thầy cô đến đón và kiểm tra y tế lập tức.", "reviewed": true}, {"id": "thuoc-phien-1", "typeId": "thuoc-phien", "category": "nhan-dien", "keywords": ["thuoc phien", "anh tuc", "nhua thuoc phien", "cây anh túc"], "question": "Thuốc phiện là chất ma túy gì và có tác hại như thế nào?", "signs": "Thuộc nhóm ma túy tự nhiên chiết xuất từ cây anh túc, thường ở dạng khối nhựa hoặc gói nhựa màu nâu đen có mùi hắc khi đốt.", "action": "Thuốc phiện gây nghiện rất cao và khó cai nghiện. Bạn tuyệt đối tránh xa và báo cơ quan chức năng nếu phát hiện cây anh túc hoặc chất nghi là thuốc phiện.", "reviewed": true}, {"id": "cocaine-1", "typeId": "cocaine", "category": "nhan-dien", "keywords": ["cocaine", "coca", "cay coca", "bot trang cocaine"], "question": "Cocaine có nguồn gốc từ đâu và gây nguy hiểm gì cho cơ thể?", "signs": "Ma túy tự nhiên chiết xuất từ lá cây côca, thường là bột trắng mịn hoặc mảnh nén màu trắng ngà.", "action": "Cocaine gây tê tại chỗ và kích thích tâm thần mạnh; dùng quá liều gây nhịp tim nhanh, co thắt mạch, tăng huyết áp và biến chứng tim mạch cấp.", "reviewed": true}, {"id": "morphine-1", "typeId": "morphine", "category": "nhan-dien", "keywords": ["morphine", "morphin", "thuoc giam dau gay nghien"], "question": "Morphine dùng trong y học có thể trở thành chất gây nghiện không?", "signs": "Là chất giảm đau chiết xuất từ cây thuốc phiện, đựng trong ống tiêm hoặc lọ dung dịch tiêm truyền.", "action": "Khi bị lạm dụng ngoài chỉ định của bác sĩ, Morphine gây lệ thuộc nặng và nguy hiểm tính mạng. Bạn tuyệt đối không tự ý dùng thuốc tiêm truyền trôi nổi.", "reviewed": true}, {"id": "heroin-1", "typeId": "heroin", "category": "nhan-dien", "keywords": ["heroin", "bach phien", "diamorphine", "ma tuy ban tong hop"], "question": "Heroin (bạch phiến) là ma túy gì và tại sao đặc biệt nguy hiểm?", "signs": "Ma túy bán tổng hợp điều chế từ morphin base kết hợp tiền chất Acetic anhydride, thường ép thành bánh chữ nhật hoặc bột trắng.", "action": "Heroin gây nghiện cực nhanh, tàn phá sức khỏe và dễ gây tử vong do sốc thuốc. Bạn tuyệt đối không tiếp xúc hay tò mò thử.", "reviewed": true}, {"id": "tinh-huong-can-sa-1", "typeId": "cay-can-sa", "category": "nhan-dien", "keywords": ["can sa", "tai ma", "bo can", "hut bo", "thc", "cay gai dau"], "question": "Cây cần sa và các sản phẩm chứa hoạt chất gây ảo giác (THC) ảnh hưởng thế nào đến hệ thần kinh?", "signs": "Cây lá xẻ thùy chân vịt, điếu cuốn tay có mùi khét đặc trưng hoặc tinh dầu vàng sánh đựng trong ống hút điện tử.", "action": "Hoạt chất gây ảo giác (THC) trong cần sa tác động lên hệ thần kinh trung ương, làm suy giảm trí nhớ và dễ gây nghiện. Bạn hãy nói không tuyệt đối.", "reviewed": true}, {"id": "tinh-huong-ma-tuy-da-1", "typeId": "methamphetamine", "category": "nhan-dien", "keywords": ["ma tuy da", "hang da", "methamphetamine", "dap da", "hong phien"], "question": "Ma túy đá (Methamphetamine) gây tác hại gì lên não bộ và hành vi?", "signs": "Tinh thể trắng lấp lánh giống đá vụn hoặc bị nghiền trộn vào đồ uống; người dùng hay có ống thủy tinh tự chế.", "action": "Methamphetamine là chất kích thích tổng hợp cực mạnh, làm tăng hoạt động não bất thường, gây rối loạn tâm thần, hoang tưởng và ảo giác.", "reviewed": true}, {"id": "tinh-huong-thuoc-lac-1", "typeId": "mdma", "category": "nhan-dien", "keywords": ["thuoc lac", "vien keo", "keo dong tien", "keo vuong mien", "ecstasy", "mdma"], "question": "Thuốc lắc (MDMA) có đặc điểm nhận diện và tác hại gì?", "signs": "Viên nén nhiều màu, viên nang hoặc bột trắng/màu; khi dùng kích thích người sử dụng nhảy múa, lắc điên cuồng.", "action": "Đây là ma túy tổng hợp kích thích thần kinh độc hại, có thể gây tăng thân nhiệt đột ngột và rối loạn nhịp tim. Bạn không bao giờ nuốt thử viên nén lạ.", "reviewed": true}, {"id": "tinh-huong-fentanyl-1", "typeId": "fentanyl", "category": "nhan-dien", "keywords": ["fentanyl", "ma tuy cuc doc", "bot trang cuc doc"], "question": "Vì sao Fentanyl được cảnh báo là ma túy tổng hợp có độc tính cực cao?", "signs": "Fentanyl mạnh gấp 50–100 lần morphin và 30–50 lần heroin, thường lẫn trong viên thuốc giả hoặc dung dịch không rõ nguồn gốc.", "action": "Chỉ với liều rất nhỏ khoảng 2–3 mg đã có nguy cơ gây tử vong. Bạn tuyệt đối không dùng thuốc hoặc bột không rõ xuất xứ.", "reviewed": true}, {"id": "tinh-huong-la-khat-1", "typeId": "la-khat", "category": "nhan-dien", "keywords": ["la khat", "khat", "la thien duong", "la xanh nhai", "cathinone", "cathine"], "question": "Lá Khát (lá thiên đường) là gì và có tác hại giống thảo mộc thông thường không?", "signs": "Cành lá tươi hoặc sấy khô dùng nhai trực tiếp, cuốn hút hoặc pha trà uống, chứa hoạt chất Cathinone và Cathine.", "action": "Các chất này kích thích thần kinh trung ương mạnh, dễ gây loạn thần, nghiện và tổn hại tim mạch. Bạn không nhai hay uống trà từ lá lạ.", "reviewed": true}, {"id": "tinh-huong-bi-moi-1", "category": "tinh-huong", "keywords": ["bi moi", "ru re", "ban be moi", "tu choi", "ne tranh"], "question": "Bạn bè rủ thử đồ lạ và nói chỉ một lần không sao đâu thì mình từ chối thế nào?", "signs": "Người rủ thường chê bạn nhát gan, khẳng định món đó không gây nghiện hoặc hứa giữ bí mật giúp bạn.", "action": "Bạn giữ giọng bình tĩnh, nói thẳng mình không thích và rời khỏi nhóm ngay. Bạn thật sự tốt sẽ tôn trọng quyết định của bạn.", "reviewed": true}, {"id": "tinh-huong-bi-moi-2", "category": "tinh-huong", "keywords": ["cach tu choi", "noi khong voi ma tuy", "ap luc nhom", "bi che nhat"], "question": "Sợ mất lòng bạn thân khi từ chối thử thuốc lá điện tử hoặc đồ uống lạ thì làm sao?", "signs": "Tâm lý ngại bị cô lập khiến nhiều bạn miễn cưỡng cầm thử dù trong lòng thấy bất an.", "action": "Bạn có thể viện lý do sức khỏe, bố mẹ đang đợi hoặc đổi sang hoạt động khác như đi ăn, chơi thể thao. Sức khỏe của bạn quan trọng nhất.", "reviewed": true}, {"id": "tinh-huong-lo-dung-1", "category": "tinh-huong", "keywords": ["lo dung", "lo an nham", "lo hut thu", "da thu mot lan", "so hai"], "question": "Nếu lỡ ăn nhầm hoặc thử một lần vì tò mò thì mình cần làm gì ngay?", "signs": "Bạn có thể thấy lo lắng, sợ bị trách mắng nên muốn giấu kín, dẫn đến nguy cơ bị lôi kéo tiếp hoặc chậm cấp cứu.", "action": "Bạn dừng ngay lập tức và nói thật với bố mẹ, thầy cô hoặc gọi đường dây nóng 0769.04.04.04 để được bảo vệ. Người lớn sẽ giúp bạn kịp thời.", "reviewed": true}, {"id": "tinh-huong-lo-dung-2", "category": "tinh-huong", "keywords": ["bi doa tong tien", "ep dung tiep", "bi khong che", "quay video"], "question": "Bị người xấu quay clip lúc lỡ thử rồi đe dọa ép dùng tiếp thì phải xử lý ra sao?", "signs": "Đối tượng xấu dùng lời đe dọa gửi clip cho trường hoặc gia đình để buộc bạn mua hàng hoặc lôi kéo người khác.", "action": "Bạn không làm theo yêu cầu của họ, lưu lại tin nhắn làm bằng chứng và báo ngay cho bố mẹ, nhà trường hoặc cơ quan công an để được bảo vệ.", "reviewed": true}, {"id": "tinh-huong-ban-co-dau-hieu-1", "category": "tinh-huong", "keywords": ["ban co dau hieu la", "ban than thay doi", "giup ban", "nghi ban dung ma tuy"], "question": "Thấy bạn thân dạo này hay lờ đờ ban ngày, thức khuya và xin tiền bất thường thì nên làm gì?", "signs": "Bạn học sút giảm đột ngột, hay cáu gắt vô cớ, lén lút ra ngoài gặp người lạ hoặc giấu hộp pod, gói bột nhỏ trong cặp.", "action": "Bạn đừng trêu chọc hay xa lánh, hãy trò chuyện riêng nhẹ nhàng để khuyên bạn dừng lại và cùng báo thầy cô chủ nhiệm hỗ trợ.", "reviewed": true}, {"id": "tinh-huong-ban-co-dau-hieu-2", "category": "tinh-huong", "keywords": ["ngat xiu", "co giat", "cap cuu", "so cuu ngo doc"], "question": "Bạn cùng lớp đột ngột ngã gục hoặc hoảng loạn sau khi dùng đồ lạ thì làm gì trong lúc chờ bác sĩ?", "signs": "Khó thở, vã mồ hôi lạnh, la hét vì ảo giác hoặc lơ mơ gọi không thưa.", "action": "Bạn kêu gọi thầy cô và y tế trường ngay, giữ khoảng thoáng xung quanh, đặt bạn nằm nghiêng nếu buồn nôn và giữ lại mẫu bao bì đồ uống.", "reviewed": true}, {"id": "tinh-huong-mua-online-1", "category": "tinh-huong", "keywords": ["mua qua mang", "zalo", "telegram", "facebook", "ship cod", "hang xach tay"], "question": "Những lời rao bán hàng xách tay tăng lực trong nhóm kín Zalo, Telegram có đáng tin không?", "signs": "Tài khoản ẩn danh giao hàng qua shipper, không địa chỉ cửa hàng, dùng từ lóng như đồ chill, kẹo vui, nước dâu.", "action": "Đây là kênh phát tán ma túy núp bóng phổ biến nhất hiện nay. Bạn thoát khỏi nhóm kín và tuyệt đối không đặt mua.", "reviewed": true}, {"id": "tinh-huong-mua-online-2", "category": "tinh-huong", "keywords": ["quang cao khong gay nghien", "khong len test", "thao moc thien nhien"], "question": "Người bán khẳng định hút thử không gây nghiện và không lên que thử thì có thật không?", "signs": "Lời chào hàng nhắm vào tâm lý chủ quan của học sinh, cố tình đánh tráo khái niệm giữa thảo mộc và hóa chất tổng hợp.", "action": "Đó là lời nói dối nguy hiểm. Nhiều chất ma túy thế hệ mới gây nghiện và ngộ độc nặng ngay từ những lần đầu tiếp xúc.", "reviewed": true}, {"id": "tinh-huong-tiec-tung-1", "category": "tinh-huong", "keywords": ["sinh nhat", "quan karaoke", "tu tap", "ly nuoc da rot", "do uong la"], "question": "Đi sinh nhật hoặc tụ tập ở quán hát, cần chú ý gì để tránh bị bỏ chất lạ vào đồ uống?", "signs": "Không gian tối, ồn ào, nhiều ly nước đặt lẫn lộn hoặc có người lạ bước vào mời nước đã khui nắp.", "action": "Bạn tự mở nắp chai nước mới, luôn giữ ly nước trong tầm mắt và đi cùng nhóm bạn thân đáng tin cậy khi ra về.", "reviewed": true}, {"id": "tinh-huong-cong-truong-1", "category": "tinh-huong", "keywords": ["cong truong", "hang rong", "nguoi la cho qua", "do an vat cong truong"], "question": "Đồ ăn vặt giá rẻ không nhãn mác bán quanh cổng trường có tiềm ẩn rủi ro không?", "signs": "Gói kẹo, nước uống màu sặc sỡ không ghi tên cơ sở sản xuất, hạn sử dụng mờ nhạt hoặc chữ nước ngoài không tem phụ.", "action": "Bạn không mua đồ ăn vặt trôi nổi không rõ xuất xứ và báo cho thầy cô nếu thấy có người lạ phát đồ ăn miễn phí trước cổng trường.", "reviewed": true}, {"id": "tinh-huong-kiem-tra-1", "category": "tinh-huong", "keywords": ["phan biet bang mat", "nhin co biet khong", "ngui co biet khong", "kiem tra chat la"], "question": "Mình có thể nhìn màu sắc hoặc ngửi mùi để chắc chắn một món đồ có pha chất lạ hay không?", "signs": "Các chất ma túy thế hệ mới thường được pha hương liệu thơm ngọt và đóng gói giống hệt thực phẩm thật.", "action": "Không thể kết luận bằng mắt thường hay vị giác. Nếu món đồ thiếu nguồn gốc rõ ràng hoặc có dấu hiệu khả nghi, bạn đừng thử.", "reviewed": true}, {"id": "tinh-huong-bao-tin-1", "category": "tinh-huong", "keywords": ["bao thay co", "bao bo me", "duong day nong", "hop thu tam ly", "to giac"], "question": "Phát hiện có người bán hoặc tàng trữ đồ nghi là ma túy núp bóng thì báo cho ai?", "signs": "Thấy giao dịch lén lút túi zip, pod lạ, gói bột hoặc kẹo không nhãn quanh khu vực học đường.", "action": "Bạn không tự đối đầu với người bán. Hãy báo ngay cho thầy cô, bố mẹ, công an địa phương hoặc gọi đường dây nóng 0769.04.04.04.", "reviewed": true}, {"id": "tinh-huong-bong-cuoi-1", "category": "nhan-dien", "keywords": ["bong cuoi", "khi cuoi", "n2o", "hit bong"], "question": "Bóng cười (khí N2O) rủ hút trong tiệc vui có ảnh hưởng gì đến học sinh không?", "signs": "Quả bóng cao su bơm khí từ bình kim loại, người hít cười mất kiểm soát rồi choáng váng, tê bì tay chân.", "action": "Khí N2O gây tổn thương thần kinh, thiếu máu não và dễ dẫn tới lệ thuộc. Bạn không hít bóng cười dưới bất kỳ hình thức nào.", "reviewed": true}, {"id": "tinh-huong-tam-ly-1", "category": "tinh-huong", "keywords": ["so bi treu", "ngai hoi", "ap luc hoc tap", "buon chan", "tam ly"], "question": "Đang buồn chán hoặc áp lực điểm số, mình nên tìm ai chia sẻ thay vì tìm đồ kích thích?", "signs": "Cảm giác bế tắc, mất ngủ kéo dài khiến bạn dễ bị cám dỗ bởi những lời rủ rê giải sầu tức thời.", "action": "Bạn hãy chia sẻ với bố mẹ, bạn thân, thầy cô hoặc liên hệ chuyên viên tư vấn tâm lý trường và đường dây nóng hỗ trợ bên dưới.", "reviewed": true}, {"id": "tinh-huong-phu-huynh-1", "category": "tinh-huong", "keywords": ["phu huynh", "bo me", "con cai", "dau hieu hoc sinh", "kiem tra cap sach"], "question": "Bố mẹ cần để ý những dấu hiệu nào để sớm phát hiện con bị dụ dùng đồ lạ?", "signs": "Con thay đổi giờ giấc sinh hoạt, kết quả học tụt nhanh, hay dùng tiền mặt nhiều bất thường hoặc giấu gói bột, đầu pod lạ.", "action": "Gia đình nên lắng nghe bình tĩnh, giữ kết nối gần gũi với con và phối hợp cùng thầy cô chủ nhiệm để bảo vệ con sớm nhất.", "reviewed": true}, {"id": "tinh-huong-dong-doi-1", "category": "tinh-huong", "keywords": ["thiep cam ket", "gui ban than", "noi khong", "chien dich", "la chan ai"], "question": "Ý nghĩa của việc gửi thiệp cam kết cho bạn thân trên trang này là gì?", "signs": "Một lời nhắc nhẹ giữa hai người bạn thân giúp cả hai có thêm điểm tựa tinh thần để cùng từ chối cám dỗ.", "action": "Bạn có thể tạo thiệp ở mục Gửi thiệp cam kết ngay trên trang và chia sẻ qua Zalo hoặc Messenger cho người bạn mình quý mến.", "reviewed": true}, {"id": "tinh-huong-bao-mat-1", "category": "tinh-huong", "keywords": ["luu du lieu", "bao mat", "an danh", "co bi lo khong", "hoi rieng tu"], "question": "Khi mình gõ câu hỏi hoặc tạo thiệp trên trang này thì thông tin có bị gửi đi đâu không?", "signs": "Nhiều bạn ngại hỏi vì sợ câu hỏi của mình bị lưu lại hoặc gửi về máy chủ bên ngoài.", "action": "Trang chạy hoàn toàn trên điện thoại của bạn, không gửi câu hỏi hay tên của bạn lên mạng và không lưu tài khoản.", "reviewed": true}, {"id": "tinh-huong-shisha-1", "category": "nhan-dien", "keywords": ["shisha", "hut shisha", "shisha dien tu", "huong lieu shisha"], "question": "Hút shisha hoặc shisha điện tử ở quán cà phê có rủi ro dính chất ma túy không?", "signs": "Bình hút hoặc tinh dầu pha trộn hương trái cây tại quán tự phát, không kiểm soát được thành phần bên trong bình.", "action": "Nhiều cơ sở lén trộn chất kích thích vào hương liệu để giữ khách. Bạn nên tránh xa shisha và môi trường nhiều khói độc hại.", "reviewed": true}, {"id": "tinh-huong-snus-1", "category": "nhan-dien", "keywords": ["snus", "tui ngam nicotine", "keo ngam nicotine", "tui ngam moi"], "question": "Túi ngậm nướu hoặc kẹo ngậm gắn mác giúp tỉnh táo học tập có đáng lo ngại không?", "signs": "Hộp tròn nhỏ chứa các túi bột trắng đặt dưới môi trên, dễ bị trộn hàm lượng nicotine cao hoặc chất kích thích trôi nổi.", "action": "Sản phẩm gây nghiện nhanh, tổn thương nướu và tim mạch tuổi học sinh. Bạn không nên dùng thử các loại túi ngậm lạ.", "reviewed": true}, {"id": "tinh-huong-thuoc-nho-mat-1", "category": "nhan-dien", "keywords": ["thuoc nho mat la", "nuoc nho mui la", "dung dich nho giot"], "question": "Có nên dùng thử lọ dung dịch nhỏ mắt hoặc nhỏ mũi không nhãn mác để thư giãn không?", "signs": "Lọ nhựa nhỏ chiết tay không hộp giấy, không đơn thuốc, được quảng cáo làm dịu mắt hoặc dễ ngủ tức thì.", "action": "Bạn tuyệt đối không nhỏ bất kỳ dung dịch không rõ nguồn gốc nào vào mắt, mũi hoặc miệng vì nguy cơ nhiễm độc cấp rất cao.", "reviewed": true}, {"id": "tinh-huong-my-pham-1", "category": "nhan-dien", "keywords": ["son moi chill", "nuoc hoa kich thich", "xit phong la"], "question": "Các sản phẩm gắn mác xịt thư giãn hay tinh dầu hít giúp ngủ ngon trên mạng có rủi ro gì?", "signs": "Bình xịt hoặc lọ hít cỡ nhỏ quảng cáo hít một hơi là quên hết mệt mỏi, bán kín qua tài khoản ảo.", "action": "Nhiều dung môi hít gây tổn thương não và ngạt thở đột ngột. Bạn không hít thử hơi khí từ bình xịt hoặc lọ lạ.", "reviewed": true}, {"id": "tinh-huong-do-an-nhap-1", "category": "nhan-dien", "keywords": ["banh keo xach tay", "banh my thc", "do an co la can sa", "nhan thc"], "question": "Làm sao nhận biết bánh kẹo xách tay nước ngoài có chứa thành phần cần sa?", "signs": "Trên bao bì thường có hình chiếc lá nhiều thùy hoặc các chữ như hoạt chất cần sa (THC), \"Cannabis\", \"Marijuana\", \"Hemp extract\".", "action": "Nếu thấy các ký hiệu này hoặc không đọc được thành phần trên bao bì, bạn tuyệt đối không ăn và báo ngay cho bố mẹ.", "reviewed": true}, {"id": "tinh-huong-duong-day-nong-1", "category": "tinh-huong", "keywords": ["so dien thoai khan cap", "goi ai khi can", "can giup do ngay", "so hotline", "0769040404", "hop thu"], "question": "Khi cần hỗ trợ gấp hoặc tố giác tội phạm ma túy thì liên hệ kênh nào?", "signs": "Bạn đang gặp tình huống bị ép buộc, phát hiện đồ nghi vấn hoặc có người gặp triệu chứng ngộ độc cấp.", "action": "Bạn gọi ngay đường dây nóng C04 số 0769.04.04.04 (trực 24/7 qua điện thoại, Zalo hoặc tin nhắn), gửi thư về địa chỉ hộp thư tố giác bên dưới, báo thầy cô, bố mẹ hoặc gọi 113, 115.", "reviewed": true}, {"id": "tinh-huong-gioi-thieu-1", "category": "tinh-huong", "keywords": ["la chan ai", "trang nay lam gi", "tro ly canh bao", "huong dan su dung"], "question": "Trang \"LTV – Lá chắn AI\" hỗ trợ những gì cho học sinh?", "signs": "Bạn muốn tra nhanh dấu hiệu một món đồ lạ, xem 17 loại ma túy kèm ảnh minh họa, tra cứu pháp luật hoặc gửi thiệp cam kết.", "action": "Bạn chỉ cần gõ tên món đồ hay tình huống vào ô tìm kiếm, xem danh sách 17 loại ma túy hoặc bấm gọi đường dây nóng 0769.04.04.04 khi cần hỗ trợ.", "reviewed": true}, {"id": "pdf-th-1", "typeId": "thuoc-phien", "category": "tinh-huong", "keywords": ["trong cay anh tuc", "vuon nha ban trong hoa anh tuc", "lam thuoc chua benh"], "question": "Phát hiện vườn nhà bạn trồng cây hoa anh túc để làm thuốc chữa bệnh thì mình cần làm gì?", "signs": "Cây hoa anh túc có chứa chất ma túy; mọi hành vi trồng cây chứa chất ma túy đều vi phạm pháp luật dù lấy lý do làm thuốc.", "action": "Bạn giải thích nhẹ nhàng cho bạn và gia đình hiểu quy định cấm trồng cây chứa chất ma túy, khuyên tự nguyện phá bỏ và giao nộp cho cơ quan chức năng trước khi thu hoạch để được miễn trách nhiệm hình sự.", "reviewed": true}, {"id": "pdf-th-2", "category": "tinh-huong", "keywords": ["tiec sinh nhat", "vien thuoc la", "thu di vui lam", "co lap nhom", "hanh vi ru re"], "question": "Trong tiệc sinh nhật bị bạn đưa viên thuốc lạ rủ thử rồi dọa tách khỏi nhóm thì xử lý sao?", "signs": "Người mời nói chỉ một viên không sao và thay đổi thái độ khi bạn từ chối; hành vi rủ rê, dụ dỗ sử dụng trái phép chất ma túy là vi phạm pháp luật (Điều 258 Bộ luật Hình sự).", "action": "Bạn kiên quyết giữ vững lập trường nói không, rời khỏi bữa tiệc sớm, báo cho bố mẹ hoặc thầy cô biết để được bảo vệ trước áp lực nhóm.", "reviewed": true}, {"id": "pdf-th-3", "category": "tinh-huong", "keywords": ["quan ca phe", "nuoc thu gian cuc manh", "uong nham chat la", "choang vang mat kiem soat"], "question": "Tại quán cà phê lỡ uống phải nước miễn phí khiến choáng váng, mất kiểm soát thì xử lý thế nào?", "signs": "Người lạ mời loại nước quảng cáo sảng khoái như thiên đường, sau khi uống xuất hiện hoa mắt, choáng váng.", "action": "Bạn lập tức dừng uống, giữ lại chai hoặc ly nước làm mẫu, tìm người thân, nhân viên quán đáng tin hoặc gọi cấp cứu 115, người nhà đến đưa đi kiểm tra y tế và trình báo công an.", "reviewed": true}, {"id": "pdf-th-4", "category": "tinh-huong", "keywords": ["nguoi than mua ban ma tuy", "gia dinh vi pham", "giang xe to cao"], "question": "Phát hiện người thân trong gia đình có dấu hiệu mua bán trái phép chất ma túy thì giải quyết ra sao?", "signs": "Thấy người thân cất giấu gói lạ, giao dịch lén lút khiến bạn giằng xé giữa tình cảm gia đình và trách nhiệm pháp luật.", "action": "Bạn bình tĩnh trao đổi với người lớn đáng tin cậy khác trong nhà để khuyên ngăn người thân chấm dứt ngay hành vi sai trái và chủ động ra tự thú hoặc trình báo công an để nhận khoan hồng.", "reviewed": true}, {"id": "pdf-th-5", "category": "tinh-huong", "keywords": ["ban than van chuyen hang", "kho khan tai chinh", "cho hang kiem tien"], "question": "Bạn thân gặp khó khăn tài chính, lén vận chuyển gói hàng nghi ma túy và không nghe khuyên thì làm gì?", "signs": "Bạn thừa nhận đang đi giao gói đồ mờ ám để kiếm tiền công cao dù đã được khuyên ngăn.", "action": "Bạn tuyệt đối không tiếp tay, hãy thông báo sớm cho gia đình bạn ấy, thầy cô chủ nhiệm hoặc đường dây nóng 0769.04.04.04 để ngăn bạn sa sâu vào vòng lao lý.", "reviewed": true}, {"id": "pdf-th-6", "category": "tinh-huong", "keywords": ["tiktoker", "livestream ban banh keo", "bao bi tieng nuoc ngoai", "mang xa hoi"], "question": "Thấy tài khoản mạng xã hội livestream bán bánh, kẹo, trà sữa in tiếng nước ngoài rất hút người trẻ thì làm gì?", "signs": "Bao bì tiếng nước ngoài bắt mắt, nhiều bình luận ca ngợi cảm giác sảng khoái nhưng không rõ đơn vị nhập khẩu hay kiểm định.", "action": "Bạn không đặt mua, không chia sẻ hay bình luận cổ xúy, đồng thời cảnh báo bạn bè và báo cáo tài khoản vi phạm hoặc gửi tin cho đường dây nóng 0769.04.04.04.", "reviewed": true}, {"id": "pdf-th-7", "category": "tinh-huong", "keywords": ["nha tro", "dong kin cua", "mui la nong ban dem", "mua da vien nhieu lan", "dieu che ma tuy"], "question": "Phát hiện người ở khu trọ đóng kín cửa, có mùi nồng lạ ban đêm và hay mua đá viên thì xử lý thế nào?", "signs": "Ít giao tiếp, đóng kín cửa, phát ra mùi hóa chất khó chịu ban đêm và mua nhiều đá viên nghi hỗ trợ điều chế ma túy.", "action": "Bạn tuyệt đối không tự ý gõ cửa kiểm tra hay đối đầu trực tiếp. Hãy kể ngay cho bố mẹ và báo cho Công an cấp xã hoặc đường dây nóng 0769.04.04.04 đến xác minh.", "reviewed": true}, {"id": "pdf-th-8", "category": "tinh-huong", "keywords": ["san bay", "xach gium tui qua", "hanh ly qua can", "dua tien cong lon"], "question": "Ở sân bay có người mới quen nhờ xách giùm túi quà vì quá cân và trả tiền công lớn thì làm gì?", "signs": "Người lạ lấy cớ hành lý quá cân, trả trước khoản tiền lớn để nhờ mang giúp túi đồ không rõ bên trong.", "action": "Bạn từ chối dứt khoát, không nhận giữ hay mang hộ hành lý của người khác vì có thể chứa ma túy khiến bạn bị truy cứu trách nhiệm hình sự; hãy báo ngay an ninh sân bay.", "reviewed": true}, {"id": "pdf-th-9", "category": "tinh-huong", "keywords": ["cop xe may dien", "ban muon xe", "goi la trong cop xe"], "question": "Cho bạn mượn xe máy điện xong phát hiện gói lạ giống ma túy tổng hợp để quên trong cốp xe thì làm gì?", "signs": "Gói tinh thể hoặc viên nén lạ bỏ lại trong cốp xe sau khi người khác mượn sử dụng.", "action": "Bạn không chạm tay trực tiếp vào gói lạ và không tự ý vứt bỏ hay giữ lại. Hãy báo ngay cho bố mẹ cùng công an địa phương giữ nguyên hiện trạng để làm rõ.", "reviewed": true}, {"id": "pdf-th-10", "category": "tinh-huong", "keywords": ["tuyen ban hang online", "nghi he lam them", "chot don banh keo xach tay", "ban ma tuy nup bong"], "question": "Làm cộng tác viên bán bánh kẹo xách tay online dịp hè nhưng thấy đơn vị bất minh, nghi bán ma túy núp bóng thì sao?", "signs": "Chỉ nhận đăng bài chốt đơn cho quản lý giấu mặt giao hàng, dấu hiệu hàng hóa mờ ám và giá cao bất thường.", "action": "Bạn dừng hợp tác ngay lập tức, không xóa tin nhắn trao đổi hay thông tin tài khoản để làm bằng chứng, báo cho bố mẹ và trình báo công an địa phương.", "reviewed": true}, {"id": "pdf-th-11", "category": "tinh-huong", "keywords": ["vali troi dat", "bai bien", "goi tra tinh the trang"], "question": "Đi dạo biển thấy vali trôi dạt chứa các gói trà bên trong có tinh thể màu trắng thì xử lý ra sao?", "signs": "Vali mới trôi vào bờ chứa nhiều gói giống gói trà nhưng bên trong là tinh thể trắng nghi ma túy.", "action": "Bạn và gia đình không chạm vào hay mở thêm gói bên trong vì có thể gây ngộ độc, giữ nguyên vị trí và báo ngay cho công an, bộ đội biên phòng hoặc chính quyền địa phương.", "reviewed": true}, {"id": "pdf-th-12", "category": "tinh-huong", "keywords": ["nhat duoc tui vai", "ben xe buyt", "vien thuoc nhieu mau"], "question": "Nhặt được túi vải ở bến xe buýt bên trong có nhiều viên thuốc màu nghi ma túy tổng hợp thì làm gì?", "signs": "Túi bỏ quên chứa nhiều viên nén sặc sỡ; nếu bỏ mặc lại có thể khiến người khác hoặc trẻ nhỏ nhặt nhầm.", "action": "Bạn không vứt bừa bãi mà giữ nguyên túi, tránh chạm trực tiếp vào viên thuốc và báo ngay cho bảo vệ bến xe, thầy cô hoặc cơ quan công an gần nhất tiếp nhận.", "reviewed": true}, {"id": "pdf-th-13", "category": "tinh-huong", "keywords": ["xe khach", "vung cao", "cat giau goi nghi ma tuy", "hen quan ca phe"], "question": "Trên xe khách thấy người lén cất giấu gói nghi ma túy và nghe hẹn 2 tiếng nữa gặp ở quán cà phê thì làm gì?", "signs": "Hành khách lén giấu bọc hàng khả nghi và trao đổi điểm hẹn giao nhận cụ thể.", "action": "Bạn giữ bình tĩnh, không để đối tượng phát hiện mình đang theo dõi, ghi nhớ đặc điểm nhận dạng, biển số xe, điểm hẹn và báo ngay cho đường dây nóng 0769.04.04.04 hoặc công an gần nhất.", "reviewed": true}, {"id": "pdf-th-14", "category": "tinh-huong", "keywords": ["anh trai", "gay sut nhanh", "mat tham quang", "giay bac chay do", "ong hut nhua"], "question": "Thấy anh trai gầy sút nhanh, mắt thâm quầng và trong phòng có giấy bạc cháy dở, ống hút nhựa thì làm gì?", "signs": "Dấu hiệu bất thường về sức khỏe, tính khí hay cáu gắt kèm dụng cụ nghi sử dụng chất ma túy.", "action": "Bạn giữ bình tĩnh, không trách mắng hay xa lánh anh, hãy báo ngay cho bố mẹ biết để gia đình quan tâm đưa anh đi kiểm tra và hỗ trợ cai nghiện sớm.", "reviewed": true}, {"id": "pdf-th-15", "category": "tinh-huong", "keywords": ["da ngoai", "ong thuy tinh", "nhom hoc sinh hut ma tuy da"], "question": "Trong chuyến dã ngoại thấy nhóm học sinh lớp khác lén hút thứ gì đó trong ống thủy tinh thì xử lý ra sao?", "signs": "Nhóm bạn tách đoàn lén hút qua ống thủy tinh và có biểu hiện lờ đờ hoặc kích động lạ thường.", "action": "Bạn không lại gần xem hay tự ý can ngăn một mình mà hãy báo ngay cho giáo viên phụ trách đoàn hoặc người quản lý khu dã ngoại xử lý kịp thời.", "reviewed": true}, {"id": "pl-luat-2025-1", "category": "phap-luat", "keywords": ["luat phong chong ma tuy 2025", "quoc hoi ban hanh", "hanh vi bi cam", "11 nhom hanh vi"], "question": "Luật Phòng, chống ma túy mới nhất được ban hành năm nào và quy định mấy nhóm hành vi bị cấm?", "signs": "Luật Phòng, chống ma túy lần đầu ban hành năm 2000, sửa đổi năm 2008, 2021 và mới nhất được Quốc hội khóa XV thông qua ngày 10 tháng 12 năm 2025.", "action": "Theo Điều 5 Luật Phòng, chống ma túy năm 2025 có 11 nhóm hành vi bị nghiêm cấm. Bạn cần nắm rõ để tránh vi phạm dù vô tình.", "reviewed": true}, {"id": "pl-khai-niem-1", "category": "phap-luat", "keywords": ["chat gay nghien", "te nan ma tuy", "nguoi nghien ma tuy", "dinh nghia"], "question": "Pháp luật định nghĩa thế nào là chất gây nghiện, tệ nạn ma túy và người nghiện ma túy?", "signs": "Điều 2 Luật Phòng, chống ma túy phân biệt rõ: chất gây nghiện (kích thích/ức chế thần kinh dễ gây nghiện), tệ nạn ma túy (hành vi vi phạm chưa đến mức hình sự) và người nghiện ma túy (người lệ thuộc vào các chất này).", "action": "Hiểu đúng khái niệm giúp bạn nhận diện rõ ranh giới vi phạm hành chính và hình sự để chủ động phòng tránh.", "reviewed": true}, {"id": "pl-giam-sat-1", "category": "phap-luat", "keywords": ["giam sat dien tu", "quan ly nguoi su dung", "thoi han 1 nam", "truong cong an cap xa"], "question": "Người sử dụng trái phép chất ma túy và người cai nghiện tự nguyện bị quản lý, giám sát ra sao?", "signs": "Người sử dụng trái phép chất ma túy bị quản lý 01 năm (không phải xử lý hành chính) do Trưởng Công an cấp xã ra quyết định; người cai nghiện tự nguyện/sau cai chịu biện pháp giám sát điện tử.", "action": "Người đang bị quản lý phải khai báo chính xác thông tin và có mặt khi Công an xã, UBND cấp xã triệu tập; tổ chức, gia đình cần phối hợp đưa đi xét nghiệm chất ma túy.", "reviewed": true}, {"id": "pl-cai-nghien-1", "category": "phap-luat", "keywords": ["cai nghien ma tuy", "bao nhieu tuoi", "2 hinh thuc", "5 giai doan", "24 thang", "36 thang"], "question": "Độ tuổi, hình thức và thời hạn cai nghiện ma túy được quy định thế nào?", "signs": "Cơ sở cai nghiện tiếp nhận người từ đủ 12 tuổi (cơ sở công lập cho người từ đủ 18 tuổi). Có 2 hình thức (tự nguyện và bắt buộc) với quy trình 5 giai đoạn.", "action": "Thời hạn cai nghiện lần đầu là 24 tháng, từ lần thứ hai trở lên là 36 tháng; sau cai chịu quản lý 01 năm (tự nguyện/từ đủ 12 đến dưới 18 tuổi) hoặc 02 năm (bắt buộc). Methadone là biện pháp can thiệp giảm tác hại.", "reviewed": true}, {"id": "pl-ngay-toan-dan-1", "category": "phap-luat", "keywords": ["ngay toan dan phong chong ma tuy", "26/6", "thang hanh dong", "3 nhom ma tuy"], "question": "Ngày toàn dân phòng, chống ma túy là ngày nào và ma túy được chia thành mấy nhóm chính?", "signs": "Ngày 26 tháng 6 hằng năm là Ngày toàn dân phòng, chống ma túy (tháng 6 là Tháng hành động). Dựa theo nguồn gốc có 3 nhóm: tự nhiên, bán tổng hợp và tổng hợp.", "action": "Ma túy tổng hợp thường nguy hiểm hơn vì độc tính cao, gây rối loạn tâm thần nghiêm trọng; với học sinh còn gây suy giảm trí nhớ và giảm tập trung.", "reviewed": true}, {"id": "pl-hanh-chinh-1", "category": "phap-luat", "keywords": ["xu phat hanh chinh", "nghi dinh 282", "su dung trai phep bi phat", "ky thi nguoi cai nghien"], "question": "Sử dụng trái phép chất ma túy chưa đến mức hình sự hoặc kỳ thị người cai nghiện bị phạt hành chính bao nhiêu?", "signs": "Theo Khoản 1 Điều 30 Nghị định 282/2025/NĐ-CP, cả hành vi sử dụng trái phép chất ma túy lẫn hành vi kỳ thị người cai nghiện đều bị xử phạt.", "action": "Mức phạt là phạt cảnh cáo hoặc phạt tiền từ 1.000.000 đồng đến 2.000.000 đồng. Bạn cần tránh xa chất cấm và không kỳ thị người đang làm lại cuộc đời.", "reviewed": true}, {"id": "pl-hanh-chinh-2", "category": "phap-luat", "keywords": ["tang tru hanh chinh", "trong cay thuoc phien phat", "moi gioi su dung", "can tro xet nghiem"], "question": "Các hành vi tàng trữ, trồng cây ma túy, môi giới hoặc cản trở xét nghiệm bị phạt hành chính mức nào?", "signs": "Theo Điều 30 Nghị định 282/2025/NĐ-CP, mức phạt tăng theo tính chất vi phạm; thời hạn tạm giữ để xác định tình trạng nghiện tối đa 05 ngày.", "action": "Tàng trữ phạt 2–5 triệu đồng; trồng cây phạt 5–10 triệu đồng; môi giới, giúp sức sử dụng hoặc chống đối, cản trở xét nghiệm bị phạt 10–20 triệu đồng.", "reviewed": true}, {"id": "pl-hanh-chinh-3", "category": "phap-luat", "keywords": ["karaoke", "khach san", "cung cap dia diem", "huong dan su dung ma tuy"], "question": "Cơ sở kinh doanh để xảy ra sử dụng ma túy, hướng dẫn sử dụng hoặc cung cấp địa điểm bị phạt ra sao?", "signs": "Chủ quán karaoke, nhà hàng, khách sạn hoặc cá nhân chứa chấp, hướng dẫn sử dụng trái phép chất ma túy.", "action": "Nhà hàng/karaoke/khách sạn bị phạt 20–40 triệu và tước giấy phép 3–6 tháng (hoặc thu hồi); hướng dẫn sử dụng phạt 40–50 triệu; cung cấp địa điểm, phương tiện tàng trữ phạt 50–75 triệu đồng.", "reviewed": true}, {"id": "pl-hinh-su-trong-cay", "category": "phap-luat", "keywords": ["dieu 247", "dieu 248", "san xuat ma tuy", "trong cay ma tuy di tu"], "question": "Tội trồng cây chứa chất ma túy và sản xuất trái phép chất ma túy bị xử lý hình sự thế nào?", "signs": "Theo Điều 247 và 248 Bộ luật Hình sự sửa đổi 2025, người trồng cây tái phạm bị phạt tù 06 tháng đến 03 năm.", "action": "Sản xuất trái phép phạt tù 03–07 năm (có tổ chức 07–15 năm; từ 30 kg nhựa thuốc phiện/cần sa/cao côca trở lên phạt chung thân hoặc tử hình). Nếu tự nguyện phá bỏ, giao nộp trước thu hoạch được miễn trách nhiệm hình sự.", "reviewed": true}, {"id": "pl-hinh-su-tang-tru", "category": "phap-luat", "keywords": ["dieu 249", "tang tru trai phep", "cat giu ma tuy", "100g ma tuy"], "question": "Giữ, cất giữ chất ma túy không nhằm mua bán, vận chuyển có bị phạt tù không?", "signs": "Theo Điều 249 Bộ luật Hình sự, hành vi giữ, cất giữ trái phép chất ma túy cấu thành tội tàng trữ trái phép chất ma túy.", "action": "Đã bị phạt hành chính mà tiếp tục tàng trữ bị phạt tù 03–05 năm; tàng trữ từ 100g heroin, cocaine, ketamine hoặc ma túy đá bị phạt tù 15–20 năm hoặc tù chung thân.", "reviewed": true}, {"id": "pl-hinh-su-van-chuyen", "category": "phap-luat", "keywords": ["dieu 250", "van chuyen ho", "cam giup", "ship ho", "su dung nguoi duoi 16 tuoi"], "question": "Cầm giúp hoặc vận chuyển trái phép chất ma túy (kể cả số lượng nhỏ) bị phạt tù bao lâu?", "signs": "Theo Điều 250 Bộ luật Hình sự, chỉ từ 0,1g đến dưới 05g heroin hoặc 01g nhựa thuốc phiện đã đủ mức phạt tù 03–07 năm.", "action": "Sử dụng người dưới 16 tuổi để vận chuyển bị phạt tù 07–15 năm; vận chuyển từ 100g heroin trở lên có thể bị phạt tù 20 năm hoặc chung thân. Bạn tuyệt đối không nhận giữ hay ship hộ bưu phẩm lạ.", "reviewed": true}, {"id": "pl-hinh-su-mua-ban", "category": "phap-luat", "keywords": ["dieu 251", "dieu 252", "mua ban ma tuy", "ban cho nguoi duoi 16 tuoi", "chiem doat ma tuy"], "question": "Tội mua bán và chiếm đoạt chất ma túy theo Bộ luật Hình sự bị xử phạt ở khung nào?", "signs": "Theo Điều 251 và 252 Bộ luật Hình sự, mức án rất nghiêm khắc ngay từ khung cơ bản.", "action": "Mua bán trái phép phạt tù 03–07 năm (bán cho người dưới 16 tuổi 07–15 năm; từ 03 kg heroin/cocaine/fentanyl trở lên phạt chung thân hoặc tử hình). Chiếm đoạt chất ma túy phạt tù 01–05 năm, cao nhất tù chung thân.", "reviewed": true}, {"id": "pl-hinh-su-to-chuc", "category": "phap-luat", "keywords": ["dieu 255", "dieu 256", "to chuc su dung", "chua chap", "cho muon dia diem"], "question": "Tổ chức sử dụng hoặc cho mượn địa điểm chứa chấp việc dùng ma túy bị phạt tù thế nào?", "signs": "Theo Điều 255 và 256 Bộ luật Hình sự, cả người tổ chức lẫn người cho thuê, cho mượn chỗ đều bị xử lý hình sự.", "action": "Tổ chức sử dụng khởi điểm 03–07 năm tù (cho người dưới 13 tuổi bị phạt 15–20 năm). Chứa chấp khởi điểm 02–07 năm tù (chứa chấp người dưới 16 tuổi bị phạt 07–15 năm).", "reviewed": true}, {"id": "pl-hinh-su-tai-su-dung", "category": "phap-luat", "keywords": ["dieu 256a", "dang cai nghien ma su dung", "quan ly sau cai", "tai pham su dung ma tuy"], "question": "Người đang cai nghiện hoặc trong thời hạn quản lý sau cai mà sử dụng lại ma túy bị xử lý sao?", "signs": "Theo Điều 256a Bộ luật Hình sự sửa đổi 2025, hành vi này không chỉ dừng ở xử phạt hành chính mà bị truy cứu hình sự.", "action": "Người đang cai nghiện, điều trị thuốc thay thế, đang quản lý sau cai hoặc trong vòng 2 năm tự ý bỏ cai tự nguyện mà sử dụng lại sẽ bị phạt tù 02–03 năm; tái phạm bị phạt tù 03–05 năm.", "reviewed": true}, {"id": "pl-hinh-su-cuong-buc", "category": "phap-luat", "keywords": ["dieu 257", "dieu 258", "cuong buc", "loi keo", "du do", "ru re su dung ma tuy"], "question": "Cưỡng bức hoặc rủ rê, dụ dỗ người khác sử dụng trái phép chất ma túy bị phạt tù bao lâu?", "signs": "Theo Điều 257 và 258 Bộ luật Hình sự, mọi hành vi ép buộc hay lôi kéo đều bị phạt tù.", "action": "Rủ rê, dụ dỗ, lôi kéo ở mức nhẹ nhất phạt tù 01–05 năm. Cưỡng bức phạt tù 02–07 năm (ép phụ nữ có thai 07–15 năm; ép người dưới 13 tuổi 15–20 năm).", "reviewed": true}];
  const EMBEDDED_TYPES = [{"id": "thuoc-phien", "name": "Thuốc phiện", "group": "tu-nhien", "disguise": "Chất ma túy nhóm tự nhiên, chiết xuất từ nhựa quả cây anh túc; thường ép thành khối hoặc gói nhựa màu nâu đen.", "signs": "Khối nhựa dẻo hoặc bột màu nâu sẫm, mùi hắc đặc trưng khi đốt, thường bọc nhiều lớp túi nilon tối màu.", "harm": "Gây nghiện rất cao, lệ thuộc nhanh vào chất kích thích, suy kiệt thể chất và rất khó cai nghiện.", "refUrl": "https://tiengchuong.chinhphu.vn/tac-hai-cua-ma-tuy-va-cach-nhan-biet-cac-loai-ma-tuy-pho-bien-11333915.htm", "refName": "Trang tin Chính phủ – Nhận biết các loại ma túy", "image": "./assets/drugs/thuoc-phien.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "cay-can-sa", "name": "Cây cần sa", "group": "tu-nhien", "disguise": "Cây thân thảo có chứa hoạt chất gây ảo giác (THC), thường phơi khô lấy lá, hoa để cuốn điếu hút hoặc chiết tinh dầu.", "signs": "Lá xẻ thùy răng cưa hình chân vịt đặc trưng; thảo mộc khô có mùi khét nồng rõ rệt khi đốt.", "harm": "Tác động trực tiếp lên hệ thần kinh trung ương, gây ảo giác, suy giảm trí nhớ và dễ gây nghiện.", "refUrl": "https://tiengchuong.chinhphu.vn/canh-bao-tac-hai-cua-can-sa-va-cac-san-pham-chua-thc-11324779.htm", "refName": "Trang tin Chính phủ – Cảnh báo tác hại của cần sa", "image": "./assets/drugs/cay-can-sa.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "la-khat", "name": "Lá Khát (lá thiên đường)", "group": "tu-nhien", "disguise": "Loại lá cây chứa hoạt chất Cathinone và Cathine; người dùng thường nhai lá tươi, lá khô, cuốn hút hoặc pha trà uống.", "signs": "Cành lá xanh hoặc lá sấy khô đóng túi nhỏ không nhãn mác, được rao như trà thảo mộc tạo hưng phấn.", "harm": "Kích thích mạnh thần kinh trung ương, dễ gây loạn thần, lệ thuộc kéo dài và tổn hại tim mạch.", "refUrl": "https://cand.vn/canh-bao-ma-tuy-la-khat-la-thien-duong-post405210.html", "refName": "Báo Công an Nhân dân – Cảnh báo ma túy lá Khát", "image": "./assets/drugs/la-khat.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "nam-psilocybe", "name": "Nấm Psilocybe (nấm thức thần)", "group": "tu-nhien", "disguise": "Ma túy tự nhiên có hoạt chất chính là psilocybin, tồn tại dưới dạng nấm khô hoặc tươi dùng ăn trực tiếp hay hãm trà.", "signs": "Thân nấm mảnh, mũ hình chóp màu nâu vàng khi khô; phần thịt nấm thường ngả xanh lam khi bị cắt hoặc dập.", "harm": "Gây trạng thái ảo giác mạnh, rối loạn cảm xúc và làm sai lệch nhận thức về không gian, thời gian.", "refUrl": "https://tiengchuong.chinhphu.vn/nam-thuc-than-loai-ma-tuy-cuc-ky-nguy-hiem-11324779.htm", "refName": "Trang tin Chính phủ – Cảnh báo nấm thức thần", "image": "./assets/drugs/nam-psilocybe.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "cocaine", "name": "Cocaine", "group": "tu-nhien", "disguise": "Ma túy tự nhiên chiết xuất từ lá cây côca, thường ở dạng bột tinh thể trắng mịn hoặc mảnh nén màu trắng ngà.", "signs": "Bột mịn màu trắng giống phấn hoặc muối tinh, đóng thành gói nhỏ hay khối ép không nhãn mác.", "harm": "Gây tê tại chỗ và kích thích tâm thần mạnh; dùng quá liều gây nhịp tim nhanh, co thắt mạch, tăng huyết áp và biến chứng tim mạch cấp.", "refUrl": "https://cand.vn/nhan-dien-tac-hai-cua-cocaine-va-cac-chat-kich-thich-post676703.html", "refName": "Báo Công an Nhân dân – Cảnh báo tác hại Cocaine", "image": "./assets/drugs/cocaine.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "morphine", "name": "Morphine", "group": "tu-nhien", "disguise": "Chất giảm đau chiết xuất từ cây thuốc phiện, được dùng trong y học theo chỉ định nghiêm ngặt nhưng bị lạm dụng ngoài kiểm soát.", "signs": "Ống tiêm hoặc lọ dung dịch tiêm truyền không có đơn bác sĩ, không qua cơ sở y tế hợp pháp.", "harm": "Khi lạm dụng gây lệ thuộc nặng, suy hô hấp, rối loạn thần kinh và nguy cơ tử vong do quá liều.", "refUrl": "https://nhandan.vn/kiem-soat-chat-che-thuoc-gay-nghien-morphine-trong-y-te-post731332.html", "refName": "Báo Nhân Dân – Kiểm soát chất gây nghiện Morphine", "image": "./assets/drugs/morphine.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "heroin", "name": "Heroin (bạch phiến)", "group": "ban-tong-hop", "disguise": "Ma túy bán tổng hợp điều chế từ morphin base kết hợp tiền chất Acetic anhydride; thường ép thành bánh chữ nhật hoặc bột trắng.", "signs": "Bánh ép hình chữ nhật bọc băng keo hoặc giấy dầu, hoặc bột trắng gói nhỏ kèm giấy bạc cháy dở.", "harm": "Gây nghiện cực nhanh sau vài lần tiếp xúc, hủy hoại sức khỏe, suy hô hấp và dễ tử vong khi sốc thuốc.", "refUrl": "https://tiengchuong.chinhphu.vn/phong-chong-te-nan-heroin-va-ma-tuy-ban-tong-hop-11333915.htm", "refName": "Trang tin Chính phủ – Cảnh báo tác hại Heroin", "image": "./assets/drugs/heroin.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "methamphetamine", "name": "Methamphetamine (ma túy đá)", "group": "tong-hop", "disguise": "Chất kích thích thần kinh tổng hợp cực mạnh thuộc nhóm amphetamine; tồn tại dạng tinh thể trong suốt giống đá vụn hoặc pha đồ uống.", "signs": "Tinh thể trắng lấp lánh giống muối hạt hoặc phèn chua; người dùng hay giữ ống thủy tinh, bình tự chế.", "harm": "Tác động trực tiếp lên não bộ, gây mất ngủ kéo dài, rối loạn tâm thần, hoang tưởng và ảo giác dẫn tới hành vi nguy hiểm.", "refUrl": "https://hatinh.gov.vn/vi/bai-viet/diem-mat-cac-loai-ma-tuy-nup-bong-thuc-pham-do-uong-thuoc-la-dien-tu-thao-moc", "refName": "Cổng TTĐT Hà Tĩnh – Nhận diện ma túy tổng hợp", "image": "./assets/drugs/methamphetamine.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "ketamine", "name": "Ketamine", "group": "tong-hop", "disguise": "Ma túy tổng hợp có tác dụng gây mê, giảm đau, thường ở dạng bột tinh thể trắng mịn dễ pha vào nước uống có ga.", "signs": "Bột trắng mịn đóng túi nhỏ hoặc để lại cặn mịn, vị hơi đắng khi bị pha lén vào ly nước giải khát.", "harm": "Gây mất trí nhớ ngắn hạn, hoang tưởng mạnh, rối loạn thị giác và mất định hướng không gian, thời gian.", "refUrl": "https://congan.daklak.gov.vn/tin-tuc-su-kien/canh-giac-voi-ma-tuy-nuoc-vui-nup-bong-thuc-pham-9429.html", "refName": "Công an Đắk Lắk – Cảnh báo Ketamine", "image": "./assets/drugs/ketamine.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "mdma", "name": "MDMA (Ecstasy, thuốc lắc)", "group": "tong-hop", "disguise": "Ma túy tổng hợp nhóm kích thích thần kinh độc hại, sản xuất dưới dạng viên nén nhiều màu in logo, viên nang hoặc bột.", "signs": "Viên nén màu sắc sặc sỡ dập hình mặt cười, vương miện, đóng trong túi zip nhỏ bán lén trong quán bar hoặc hội nhóm.", "harm": "Kích thích khiến người dùng nhảy múa, lắc điên cuồng, tăng thân nhiệt đột ngột, rối loạn nhịp tim và tổn thương não.", "refUrl": "https://www.vietnamplus.vn/giai-ma-cac-loai-ma-tuy-moi-xuat-hien-dang-dau-doc-gioi-tre-post841058.vnp", "refName": "VietnamPlus – Nhận diện ma túy tổng hợp MDMA", "image": "./assets/drugs/mdma.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "fentanyl", "name": "Fentanyl", "group": "tong-hop", "disguise": "Ma túy tổng hợp có độc tính rất cao, thường ở dạng bột trắng, dung dịch tiêm hoặc trộn lén vào viên thuốc giả.", "signs": "Lọ dung dịch hoặc viên nén trôi nổi không rõ nguồn gốc, không có hóa đơn hay chỉ định từ bác sĩ.", "harm": "Mạnh gấp 50–100 lần morphin và 30–50 lần heroin; chỉ liều rất nhỏ khoảng 2–3 mg đã có nguy cơ gây tử vong.", "refUrl": "https://vietnamnet.vn/nhan-dien-mot-so-loai-ma-tuy-cuc-doc-moi-xuat-hien-o-tphcm-2294843.html", "refName": "VietNamNet – Nhận diện các loại ma túy cực độc", "image": "./assets/drugs/fentanyl.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "lsd", "name": "LSD (bùa lưỡi, tem thư)", "group": "tong-hop", "disguise": "Chất gây ảo giác mạnh tẩm vào miếng giấy nhỏ kích thước khoảng 1,5 cm x 1,5 cm in hình sặc sỡ giống tem thư hoặc kẹo dán.", "signs": "Tờ giấy chia nhiều ô vuông nhỏ in hình mặt cười hoặc nhân vật hoạt hình, dùng ngậm tan qua lưỡi.", "harm": "Tác động trực tiếp lên não bộ trong khoảng 3 giờ, gây ảo giác dữ dội, hoảng loạn và hành vi mất kiểm soát.", "refUrl": "https://tiengchuong.chinhphu.vn/ma-tuy-tem-giay-bua-luoi-nuoc-vui-len-loi-vao-truong-hoc-11333915.htm", "refName": "Trang tin Chính phủ – Cảnh báo tem giấy và bùa lưỡi", "image": "./assets/drugs/lsd.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "nuoc-bien-ghb", "name": "Ma túy nước biển (GHB)", "group": "nup-bong", "disguise": "Hợp chất ức chế thần kinh trung ương Gamma Hydroxybutyrate dưới dạng chất lỏng không màu hoặc viên nén.", "signs": "Lọ chất lỏng nhỏ không nhãn mác hoặc bột trắng pha lén vào đồ uống tại các buổi tụ tập.", "harm": "Gây cảm giác kích động cực độ, dễ dẫn tới hành vi bạo lực, mất ý thức và ngộ độc thần kinh.", "refUrl": "https://hatinh.gov.vn/vi/bai-viet/diem-mat-cac-loai-ma-tuy-nup-bong-thuc-pham-do-uong-thuoc-la-dien-tu-thao-moc", "refName": "Cổng TTĐT Hà Tĩnh – Điểm mặt các loại ma túy núp bóng", "image": "./assets/drugs/nuoc-bien-ghb.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "nuoc-vui", "name": "Ma túy \"nước vui\" (nước sướng, nước khoái)", "group": "nup-bong", "disguise": "Dạng bột hòa tan hoặc sirô nhiều vị trái cây như nho, xoài, dâu để pha với nước uống có gas hay nước tăng lực.", "signs": "Gói bột in hình trái cây sặc sỡ như Crispy Fruit, thiếu tem phụ tiếng Việt và bán trôi nổi qua mạng.", "harm": "Rất khó phân biệt với nước uống thông thường; gây kích thích mạnh, ảo giác, rối loạn nhịp tim và ngộ độc cấp.", "refUrl": "https://congan.nghean.gov.vn/thong-tin-chuyen-de/canh-bao-toi-pham/202409/canh-giac-voi-ma-tuy-nuoc-vui-nup-bong-thuc-pham-1020492/", "refName": "Công an Nghệ An – Cảnh báo ma túy nước vui", "image": "./assets/drugs/nuoc-vui.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "banh-luoi", "name": "Bánh lười (Lazy Cakes)", "group": "nup-bong", "disguise": "Chiếc bánh ngọt mùi thơm chocolate, vị ngọt nho khô được tẩm tinh chất cần sa.", "signs": "Bánh brownie bọc túi in chữ Lazy Cakes hoặc nhãn nước ngoài lạ, quảng cáo giúp thư giãn và ngủ ngon.", "harm": "Chất ma túy ngấm nhanh vào máu gây cảm giác phê, hưng phấn, ảo giác; dùng nhiều dẫn tới nghiện và suy hô hấp.", "refUrl": "https://cand.vn/lazy-cakes-ma-tuy-moi-nup-bong-thuc-pham-banh-luoi-day-nguy-hai-post676703.html", "refName": "Báo Công an Nhân dân – Cảnh báo bánh lười chứa cần sa", "image": "./assets/drugs/banh-luoi.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "etomidate", "name": "Etomidate (núp bóng thuốc lá điện tử)", "group": "nup-bong", "disguise": "Hoạt chất gây mê đường tĩnh mạch trong y khoa bị đưa ra ngoài, pha trộn vào dung dịch thuốc lá điện tử (pod chill).", "signs": "Lọ tinh dầu nhỏ giọt hoặc đầu pod không rõ thành phần, quảng cáo không mùi và thư giãn đầu óc tức thì.", "harm": "Tác động trực tiếp lên hệ thần kinh trung ương, gây sốc, co giật, cứng đờ tay chân, mất ý thức và nguy cơ tử vong.", "refUrl": "https://nhandan.vn/pha-duong-day-ma-tuy-nup-bong-thuoc-la-dien-tu-nham-vao-hoc-sinh-sinh-vien-post940486.html", "refName": "Báo Nhân Dân – Triệt phá ma túy núp bóng thuốc lá điện tử", "image": "./assets/drugs/etomidate.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}, {"id": "can-sa-tong-hop", "name": "Cần sa tổng hợp", "group": "nup-bong", "disguise": "Hóa chất tổng hợp tác dụng tương tự hoạt chất gây ảo giác (THC), pha dung dịch phun tẩm lên thảo mộc khô rồi sấy khô (thường gọi cỏ Mỹ, K2, Spice).", "signs": "Túi zip màu sắc rực rỡ hoặc lọ tinh dầu đi kèm thảo mộc vụn, khi đốt có mùi hắc hóa chất.", "harm": "Độc tính cao gấp nhiều lần cần sa tự nhiên, gây hoang tưởng, ảo giác, co giật và thậm chí tử vong.", "refUrl": "https://viettimes.vn/dau-hieu-dung-bo-qua-khi-gioi-tre-dinh-loai-ma-tuy-co-ten-goi-mi-mieu-post194323.html", "refName": "VietTimes – Cảnh báo cần sa tổng hợp", "image": "./assets/drugs/can-sa-tong-hop.jpg", "source": "Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026 (QĐ 8577/QĐ-BTC)", "draft": false}];
  const EMBEDDED_CONFIG = {"hotline": {"label": "Đường dây nóng C04 – Bộ Công an (24/7)", "number": "0769.04.04.04", "tel": "0769040404", "note": "Tiếp nhận 24/7 qua điện thoại, Zalo và tin nhắn – bảo mật tuyệt đối danh tính người cung cấp tin.", "verified": true}, "inbox": {"label": "Gửi hộp thư tố giác – Bộ Công an", "email": "tiepnhantogiactoipham@mps.gov.vn", "url": "mailto:tiepnhantogiactoipham@mps.gov.vn", "verified": true}, "siteUrl": "https://lachanai-ltv.thpt-ltv.workers.dev/", "schoolName": "Trường THPT Lương Thế Vinh"};

const FALLBACK_TEXT =
  'Mình chưa có thông tin về món này. Đừng thử. Hãy báo thầy cô/bố mẹ hoặc gọi đường dây nóng.';

// Chỉ lọc từ đệm thật sự; giữ lại các âm tiết dễ trùng từ khóa như "co" (cỏ), "la" (lá/lạ), "thu" (thử), "do" (đỏ/đồ).
const STOP_WORDS = new Set([
  'gi', 'khong', 'ko', 'k', 'sao', 'vay', 'the', 'a', 'nhi',
  'ban', 'em', 'minh', 'toi', 'anh', 'chi', 'cho', 'xin',
  'cai', 'mon', 'loai', 'nay', 'kia', 'lam', 'qua', 'bi',
  'duoc', 'biet', 'hoi', 've', 'cua', 'va', 'hay', 'hoac',
  'neu', 'thi', 'ma', 'de', 'nhe', 'nha', 'oi', 'luon', 'voi'
]);

/**
 * Chuẩn hóa chuỗi tiếng Việt: chữ thường, bỏ dấu (gồm đ -> d), bỏ dấu câu, gộp khoảng trắng.
 */
function normalize(text) {
  if (typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tách từ đã chuẩn hóa và loại từ đệm; giữ nguyên token gốc nếu lọc xong bị rỗng.
 */
function tokenize(text) {
  const norm = normalize(text);
  if (!norm) return [];
  const rawTokens = norm.split(' ');
  const filtered = rawTokens.filter((t) => !STOP_WORDS.has(t));
  return filtered.length > 0 ? filtered : rawTokens;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 1) return 2;
  const prev = Array.from({ length: n + 1 }, (_, j) => j);
  const curr = new Array(n + 1);
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

function tokenMatches(kwTok, queryTokens) {
  for (const qTok of queryTokens) {
    if (kwTok === qTok) return true;
    if (kwTok.length >= 4 && qTok.length >= 4 && levenshtein(kwTok, qTok) <= 1) {
      return true;
    }
  }
  return false;
}

function scoreItem(normQuery, rawQueryTokens, item) {
  const keywords = Array.isArray(item.keywords) ? item.keywords : [];
  let best = { score: 0, exactPhrase: false, kwLen: 0 };

  for (const kw of keywords) {
    const normKw = normalize(kw);
    if (!normKw) continue;
    const kwTokens = normKw.split(' ');

    let matched = 0;
    for (const kwTok of kwTokens) {
      if (tokenMatches(kwTok, rawQueryTokens)) matched += 1;
    }
    const score = matched / kwTokens.length;
    const exactPhrase = normQuery.includes(normKw);
    const kwLen = kwTokens.length;

    const isBetter =
      score > best.score ||
      (score === best.score && exactPhrase && !best.exactPhrase) ||
      (score === best.score && exactPhrase === best.exactPhrase && kwLen > best.kwLen);

    if (isBetter) {
      best = { score, exactPhrase, kwLen };
    }
  }
  return best;
}

/**
 * Tìm câu trả lời phù hợp nhất cho câu hỏi của người dùng (100% offline).
 */
function findAnswer(query, qa) {
  const normQuery = normalize(query);
  if (!normQuery) {
    return { status: 'empty' };
  }
  const rawQueryTokens = normQuery.split(' ');
  const items = Array.isArray(qa) ? qa : [];

  const ranked = items
    .map((item, index) => ({
      item,
      index,
      ...scoreItem(normQuery, rawQueryTokens, item)
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.exactPhrase !== a.exactPhrase) return b.exactPhrase ? 1 : -1;
      if (b.kwLen !== a.kwLen) return b.kwLen - a.kwLen;
      return a.index - b.index;
    });

  if (ranked.length === 0 || ranked[0].score < 0.45) {
    return { status: 'fallback', score: ranked[0]?.score ?? 0 };
  }

  const best = ranked[0];
  if (best.score >= 0.75) {
    return { status: 'match', item: best.item, score: best.score };
  }

  const suggestions = ranked
    .filter((entry) => entry.score >= 0.45)
    .slice(0, 3)
    .map((entry) => entry.item);

  return { status: 'suggest', suggestions, score: best.score };
}


const VALID_GROUPS = new Set([
  'tu-nhien',
  'ban-tong-hop',
  'tong-hop',
  'nup-bong'
]);

const BANNED_SAFETY_PHRASES = [
  'an toàn',
  'không chứa ma túy',
  'yên tâm sử dụng'
];

const EXPECTED_SCHOOL_NAMES = new Set([
  'Trường THPT Lương Thế Vinh',
  'Trường Trung học phổ thông Lương Thế Vinh'
]);

function checkForbiddenText(text, contextLabel, errors) {
  const lower = String(text || '').toLowerCase();
  for (const phrase of BANNED_SAFETY_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`${contextLabel}: chứa cụm từ cấm "${phrase}"`);
    }
  }
  if (lower.includes('bộ công an')) {
    errors.push(`${contextLabel}: chứa cụm "Bộ Công an" trong mô tả nội dung`);
  }
}

function computePreview(qa, types, cfg) {
  const hasDraftType = Array.isArray(types) && types.some((t) => Boolean(t.draft));
  const hasUnreviewedQA = Array.isArray(qa) && qa.some((q) => !q.reviewed);
  const hotlineUnverified = !cfg?.hotline?.verified;
  const inboxUnverified = !cfg?.inbox?.verified;
  return hasDraftType || hasUnreviewedQA || hotlineUnverified || inboxUnverified;
}

function validateTypes(types) {
  const errors = [];
  if (!Array.isArray(types)) {
    return ['types.json phải là một mảng'];
  }
  if (types.length !== 17) {
    errors.push(`types.json phải có đúng 17 mục (hiện có ${types.length})`);
  }

  const seenIds = new Set();
  for (const [idx, item] of types.entries()) {
    const label = `types[${idx}] (${item?.id || 'no-id'})`;
    if (!item?.id || typeof item.id !== 'string') {
      errors.push(`${label}: thiếu id`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${label}: trùng id "${item.id}"`);
    } else {
      seenIds.add(item.id);
    }

    if (!VALID_GROUPS.has(item?.group)) {
      errors.push(`${label}: group "${item?.group}" không hợp lệ`);
    }

    for (const field of ['name', 'disguise', 'signs', 'harm', 'refName']) {
      if (!item?.[field] || typeof item[field] !== 'string' || !item[field].trim()) {
        errors.push(`${label}: thiếu trường ${field}`);
      } else {
        checkForbiddenText(item[field], `${label}.${field}`, errors);
      }
    }

    if (typeof item?.refUrl !== 'string' || !item.refUrl.startsWith('https://')) {
      errors.push(`${label}: refUrl phải bắt đầu bằng https://`);
    }

    if (item?.image !== null && item?.image !== undefined) {
      if (!item?.source || typeof item.source !== 'string' || !item.source.trim()) {
        errors.push(`${label}: có image thì bắt buộc phải ghi rõ source`);
      }
    }

    if (typeof item?.draft !== 'boolean') {
      errors.push(`${label}: draft phải là boolean`);
    }
  }
  return errors;
}

function validateQA(qa, types = []) {
  const errors = [];
  if (!Array.isArray(qa) || qa.length === 0) {
    return ['qa.json phải là một mảng không rỗng'];
  }

  const typeIds = new Set((Array.isArray(types) ? types : []).map((t) => t.id));
  const seenIds = new Set();

  for (const [idx, item] of qa.entries()) {
    const label = `qa[${idx}] (${item?.id || 'no-id'})`;
    if (!item?.id || typeof item.id !== 'string') {
      errors.push(`${label}: thiếu id`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${label}: trùng id "${item.id}"`);
    } else {
      seenIds.add(item.id);
    }

    if (!Array.isArray(item?.keywords) || item.keywords.length === 0) {
      errors.push(`${label}: thiếu keywords`);
    }

    for (const field of ['question', 'signs', 'action']) {
      if (!item?.[field] || typeof item[field] !== 'string' || !item[field].trim()) {
        errors.push(`${label}: thiếu trường ${field}`);
      } else {
        checkForbiddenText(item[field], `${label}.${field}`, errors);
      }
    }

    if (item?.typeId !== undefined && item.typeId !== null && !typeIds.has(item.typeId)) {
      errors.push(`${label}: typeId "${item.typeId}" không tồn tại trong types.json`);
    }

    if (typeof item?.reviewed !== 'boolean') {
      errors.push(`${label}: reviewed phải là boolean`);
    }
  }
  return errors;
}

function validateConfig(cfg) {
  const errors = [];
  if (!cfg || typeof cfg !== 'object') {
    return ['config.json phải là object'];
  }
  if (!EXPECTED_SCHOOL_NAMES.has(cfg.schoolName)) {
    errors.push('schoolName phải là "Trường THPT Lương Thế Vinh"');
  }
  if (typeof cfg.siteUrl !== 'string' || !cfg.siteUrl.startsWith('https://')) {
    errors.push('siteUrl phải bắt đầu bằng https://');
  }
  if (!cfg.hotline || typeof cfg.hotline.verified !== 'boolean' || !cfg.hotline.label) {
    errors.push('hotline thiếu label hoặc verified');
  } else if (cfg.hotline.verified && !String(cfg.hotline.number || '').trim()) {
    errors.push('hotline đã verified nhưng thiếu number');
  }
  if (!cfg.inbox || typeof cfg.inbox.verified !== 'boolean' || !cfg.inbox.label) {
    errors.push('inbox thiếu label hoặc verified');
  } else if (
    cfg.inbox.verified &&
    !String(cfg.inbox.url || '').startsWith('https://') &&
    !String(cfg.inbox.url || '').startsWith('mailto:')
  ) {
    errors.push('inbox đã verified nhưng url không hợp lệ');
  }
  return errors;
}


const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;
const MAX_TEXT_WIDTH = 920;

const CARD_THEMES = {
  wave: {
    id: 'wave',
    label: 'Sóng Xanh',
    defaultArt: 'ban-than',
    pattern: 'waves',
    frame: 'editorial',
    dark: false,
    grad: ['#1D4ED8', '#0EA5E9', '#10B981'],
    paperBg: '#FFFFFF',
    paperBorder: '#0F172A',
    paperShadow: '#0F172A',
    accent: '#FACC15',
    accentText: '#0F172A',
    badgeBg: '#DBEAFE',
    badgeText: '#1E3A8A',
    boxBg: '#EFF6FF',
    boxBorder: '#1D4ED8',
    boxShadow: '#1D4ED8',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#F8FAFC',
    pillBorder: '#CBD5E1',
    stamp: '#059669',
    stampBg: '#DCFCE7'
  },
  sunset: {
    id: 'sunset',
    label: 'Lửa Trẻ',
    defaultArt: 'ngon-duoc',
    pattern: 'rays',
    frame: 'editorial',
    dark: false,
    grad: ['#FF5E62', '#EC4899', '#F59E0B'],
    paperBg: '#FFFDF9',
    paperBorder: '#0F172A',
    paperShadow: '#0F172A',
    accent: '#FEF08A',
    accentText: '#0F172A',
    badgeBg: '#FCE7F3',
    badgeText: '#9D174D',
    boxBg: '#FFF1F2',
    boxBorder: '#E11D48',
    boxShadow: '#E11D48',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#FFF7ED',
    pillBorder: '#FDBA74',
    stamp: '#EA580C',
    stampBg: '#FFEDD5'
  },
  squad: {
    id: 'squad',
    label: 'Đêm Neon',
    defaultArt: 'la-chan',
    pattern: 'grid',
    frame: 'neon',
    dark: true,
    grad: ['#0F172A', '#1E3A8A', '#0E7490'],
    paperBg: '#111827',
    paperBorder: '#38BDF8',
    paperShadow: '#0284C7',
    accent: '#38BDF8',
    accentText: '#0F172A',
    badgeBg: '#1E293B',
    badgeText: '#7DD3FC',
    boxBg: '#0F172A',
    boxBorder: '#34D399',
    boxShadow: '#059669',
    text: '#F8FAFC',
    muted: '#CBD5E1',
    pillBg: '#1E293B',
    pillBorder: '#334155',
    stamp: '#34D399',
    stampBg: '#064E3B'
  },
  forest: {
    id: 'forest',
    label: 'Rừng Xanh',
    defaultArt: 'ban-than',
    pattern: 'notebook',
    frame: 'editorial',
    dark: false,
    grad: ['#047857', '#10B981', '#14B8A6'],
    paperBg: '#FFFDF7',
    paperBorder: '#064E3B',
    paperShadow: '#064E3B',
    accent: '#A7F3D0',
    accentText: '#064E3B',
    badgeBg: '#D1FAE5',
    badgeText: '#065F46',
    boxBg: '#ECFDF5',
    boxBorder: '#059669',
    boxShadow: '#059669',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#F0FDF4',
    pillBorder: '#A7F3D0',
    stamp: '#047857',
    stampBg: '#D1FAE5'
  },
  polaroid: {
    id: 'polaroid',
    label: 'Kỷ Niệm',
    defaultArt: 'ban-than',
    pattern: 'stripes',
    frame: 'polaroid',
    dark: false,
    grad: ['#38BDF8', '#FDBA74', '#FB7185'],
    paperBg: '#FFFFFF',
    paperBorder: '#0F172A',
    paperShadow: '#0F172A',
    accent: '#FDE047',
    accentText: '#0F172A',
    badgeBg: '#FFEDD5',
    badgeText: '#9A3412',
    boxBg: '#F0F9FF',
    boxBorder: '#0284C7',
    boxShadow: '#0284C7',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#FFFBEB',
    pillBorder: '#FDE68A',
    stamp: '#E11D48',
    stampBg: '#FFE4E6'
  },
  trophy: {
    id: 'trophy',
    label: 'Huy Chương',
    defaultArt: 'ngon-duoc',
    pattern: 'rings',
    frame: 'editorial',
    dark: false,
    grad: ['#1E3A8A', '#1D4ED8', '#D97706'],
    paperBg: '#FFFFFF',
    paperBorder: '#B45309',
    paperShadow: '#0F172A',
    accent: '#FACC15',
    accentText: '#0F172A',
    badgeBg: '#FEF3C7',
    badgeText: '#92400E',
    boxBg: '#FFFBEB',
    boxBorder: '#D97706',
    boxShadow: '#D97706',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#FEF9C3',
    pillBorder: '#FCD34D',
    stamp: '#B45309',
    stampBg: '#FEF3C7'
  }
};

/**
 * Làm sạch tên nhập vào: trim, bỏ ký tự điều khiển, cắt tối đa 30 grapheme.
 */
function cleanName(raw) {
  const cleaned = String(raw ?? '')
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return '';
  const segmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' });
  const graphemes = [];
  for (const { segment } of segmenter.segment(cleaned)) {
    graphemes.push(segment);
    if (graphemes.length >= 30) break;
  }
  return graphemes.join('').trim();
}

/**
 * Tạo 4 dòng chữ chuẩn trên thiệp cam kết.
 */
function cardLines(from, to) {
  const safeTo = cleanName(to) || 'bạn thân';
  const safeFrom = cleanName(from) || 'mình';
  return [
    `Gửi ${safeTo}`,
    'Tụi mình cùng nói không với ma túy!',
    `– ${safeFrom}`,
    'LTV – Lá chắn AI · Trường THPT Lương Thế Vinh'
  ];
}

function wrapLines(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawImageCover(ctx, img, x, y, w, h) {
  const iw = img.naturalWidth || img.width || w;
  const ih = img.naturalHeight || img.height || h;
  if (!iw || !ih) {
    ctx.drawImage(img, x, y, w, h);
    return;
  }
  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawSparkle(ctx, cx, cy, outerR, innerR, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 4;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawTape(ctx, x, y, w, h, angleRad, fill = 'rgba(254, 240, 138, 0.82)') {
  if (typeof ctx.translate !== 'function' || typeof ctx.rotate !== 'function') return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  ctx.fillStyle = fill;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

function drawBackgroundMotif(ctx, theme) {
  ctx.save();
  if (theme.pattern === 'waves') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.arc(CARD_WIDTH - 40, 140, 240, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(90, CARD_HEIGHT - 130, 260, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme.pattern === 'rays') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(CARD_WIDTH / 2, 0);
      ctx.lineTo(i * 220 - 80, CARD_HEIGHT);
      ctx.lineTo(i * 220 + 20, CARD_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }
  } else if (theme.pattern === 'grid') {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 2;
    for (let x = 54; x < CARD_WIDTH; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CARD_HEIGHT);
      ctx.stroke();
    }
    for (let y = 54; y < CARD_HEIGHT; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CARD_WIDTH, y);
      ctx.stroke();
    }
  } else if (theme.pattern === 'stripes') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let x = -400; x < CARD_WIDTH + 400; x += 96) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 42, 0);
      ctx.lineTo(x - 240, CARD_HEIGHT);
      ctx.lineTo(x - 282, CARD_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }
  } else if (theme.pattern === 'rings') {
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.2)';
    ctx.lineWidth = 6;
    for (const r of [220, 340, 460]) {
      ctx.beginPath();
      ctx.arc(CARD_WIDTH / 2, 340, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    for (let gx = 48; gx < CARD_WIDTH; gx += 68) {
      for (let gy = 48; gy < CARD_HEIGHT; gy += 68) {
        ctx.beginPath();
        ctx.arc(gx, gy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function drawSchoolEmblem(ctx, logo, cx, cy, radius, ringColor) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
  ctx.fillStyle = ringColor;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#0F172A';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();
  if (logo && (logo.complete === undefined || logo.complete)) {
    drawImageCover(ctx, logo, cx - radius, cy - radius, radius * 2, radius * 2);
  } else {
    ctx.fillStyle = '#1D4ED8';
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${Math.round(radius * 0.6)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LTV', cx, cy);
  }
  ctx.restore();
}

/**
 * Vẽ thiệp cam kết 1080×1350 theo 6 theme và ảnh minh họa / ảnh riêng (chỉ dùng fillText, chống XSS).
 */
function drawCard(canvas, lines, logo = null, themeKey = 'wave', artwork = null) {
  const theme = CARD_THEMES[themeKey] || CARD_THEMES.wave;
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Nền gradient theo chủ đề
  if (typeof ctx.createLinearGradient === 'function') {
    const bgGrad = ctx.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT);
    bgGrad.addColorStop(0, theme.grad[0]);
    bgGrad.addColorStop(0.5, theme.grad[1]);
    bgGrad.addColorStop(1, theme.grad[2]);
    ctx.fillStyle = bgGrad;
  } else {
    ctx.fillStyle = theme.grad[0];
  }
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // 2. Họa tiết nền riêng cho từng theme
  drawBackgroundMotif(ctx, theme);

  // 3. Thanh sticker trạng thái trên cùng
  drawRoundedRect(ctx, 72, 46, 360, 54, 27);
  ctx.fillStyle = theme.accent;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.paperBorder;
  ctx.stroke();
  ctx.fillStyle = theme.accentText;
  ctx.font = '800 24px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAM KẾT BẠN THÂN', 252, 73);

  drawRoundedRect(ctx, CARD_WIDTH - 342, 46, 270, 54, 27);
  ctx.fillStyle = theme.dark ? '#1E293B' : '#0F172A';
  ctx.fill();
  if (theme.dark) {
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('100% TỈNH TÁO', CARD_WIDTH - 207, 73);

  // 4. Khung giấy chính của thiệp
  const cardX = 72;
  const cardY = 132;
  const cardW = CARD_WIDTH - 144;
  const cardH = CARD_HEIGHT - 208;

  drawRoundedRect(ctx, cardX + 12, cardY + 12, cardW, cardH, 36);
  ctx.fillStyle = theme.paperShadow;
  ctx.fill();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = theme.paperBg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = theme.paperBorder;
  ctx.stroke();

  if (theme.pattern === 'notebook') {
    ctx.save();
    ctx.strokeStyle = 'rgba(5, 150, 105, 0.09)';
    ctx.lineWidth = 2;
    for (let ny = cardY + 72; ny < cardY + cardH - 40; ny += 52) {
      ctx.beginPath();
      ctx.moveTo(cardX + 28, ny);
      ctx.lineTo(cardX + cardW - 28, ny);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Băng dính washi trang trí 2 góc trên
  const tapeColor = theme.dark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(254, 240, 138, 0.84)';
  drawTape(ctx, cardX + 54, cardY + 10, 148, 40, -0.32, tapeColor);
  drawTape(ctx, cardX + cardW - 54, cardY + 10, 148, 40, 0.32, tapeColor);

  // Ngôi sao lấp lánh 3 góc
  drawSparkle(ctx, cardX + 68, cardY + 118, 20, 7, theme.accent);
  drawSparkle(ctx, cardX + cardW - 72, cardY + 132, 24, 8, theme.grad[1]);
  drawSparkle(ctx, cardX + 82, cardY + cardH - 166, 18, 6, theme.grad[2]);

  // 5. Khung ảnh minh họa / ảnh riêng + Huy hiệu logo trường
  const artReady = Boolean(
    artwork && (artwork.complete === undefined || artwork.complete) && (artwork.naturalWidth === undefined || artwork.naturalWidth > 0)
  );

  let contentTopY = cardY + 256;

  if (artReady) {
    const isPolaroid = theme.frame === 'polaroid';
    const frameW = isPolaroid ? 430 : 320;
    const frameH = isPolaroid ? 268 : 244;
    const frameX = (CARD_WIDTH - frameW) / 2;
    const frameY = cardY + 38;

    drawRoundedRect(ctx, frameX + 8, frameY + 8, frameW, frameH, 24);
    ctx.fillStyle = theme.boxBorder;
    ctx.fill();

    ctx.save();
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.clip();
    drawImageCover(ctx, artwork, frameX, frameY, frameW, frameH);
    ctx.restore();

    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 24);
    ctx.lineWidth = 4;
    ctx.strokeStyle = theme.paperBorder;
    ctx.stroke();

    // Huy hiệu trường nhỏ gắn góc dưới phải khung ảnh
    drawSchoolEmblem(ctx, logo, frameX + frameW - 20, frameY + frameH - 18, 42, theme.accent);
    contentTopY = frameY + frameH + 26;
  } else {
    const logoRadius = 92;
    const logoCenterY = cardY + 46 + logoRadius;
    drawSchoolEmblem(ctx, logo, CARD_WIDTH / 2, logoCenterY, logoRadius, theme.accent);
    contentTopY = logoCenterY + logoRadius + 30;
  }

  // 6. Pill Gửi <to>
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '800 42px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const toLines = wrapLines(ctx, lines[0] || '', MAX_TEXT_WIDTH - 140);
  const toPillH = toLines.length * 52 + 22;
  const toPillY = contentTopY;
  drawRoundedRect(ctx, 136, toPillY, CARD_WIDTH - 272, toPillH, 22);
  ctx.fillStyle = theme.badgeBg;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.boxBorder;
  ctx.stroke();

  ctx.fillStyle = theme.badgeText;
  let y = toPillY + 12;
  for (const line of toLines) {
    ctx.fillText(line, CARD_WIDTH / 2, y);
    y += 52;
  }

  // 7. Khung câu cam kết nổi bật
  const boxY = Math.max(524, toPillY + toPillH + 22);
  const boxH = 246;
  drawRoundedRect(ctx, 120 + 8, boxY + 8, CARD_WIDTH - 240, boxH, 28);
  ctx.fillStyle = theme.boxShadow;
  ctx.fill();

  drawRoundedRect(ctx, 120, boxY, CARD_WIDTH - 240, boxH, 28);
  ctx.fillStyle = theme.boxBg;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.paperBorder;
  ctx.stroke();

  ctx.fillStyle = theme.text;
  ctx.font = '900 52px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const msgLines = wrapLines(ctx, lines[1] || '', MAX_TEXT_WIDTH - 150);
  const totalMsgHeight = msgLines.length * 66;
  let msgY = boxY + (boxH - totalMsgHeight) / 2;
  for (const line of msgLines) {
    ctx.fillText(line, CARD_WIDTH / 2, msgY);
    msgY += 66;
  }

  // 8. 3 pill checklist nhỏ
  const checks = ['Không thử đồ lạ', 'Nhắc nhau tỉnh táo', 'Báo người lớn'];
  const pillY = boxY + boxH + 28;
  const pillW = 248;
  const gap = 18;
  const startX = (CARD_WIDTH - (pillW * 3 + gap * 2)) / 2;
  ctx.font = '700 22px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  checks.forEach((label, idx) => {
    const px = startX + idx * (pillW + gap);
    drawRoundedRect(ctx, px, pillY, pillW, 46, 23);
    ctx.fillStyle = theme.pillBg;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = theme.pillBorder;
    ctx.stroke();
    ctx.fillStyle = theme.text;
    ctx.fillText(label, px + pillW / 2, pillY + 23);
  });

  // 9. Chữ ký – <from> + Con dấu tròn Lá chắn xanh
  ctx.textBaseline = 'top';
  ctx.fillStyle = theme.stamp;
  ctx.font = '800 42px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const fromLines = wrapLines(ctx, lines[2] || '', MAX_TEXT_WIDTH - 280);
  let fromY = pillY + 72;
  for (const line of fromLines) {
    ctx.fillText(line, CARD_WIDTH / 2 - 60, fromY);
    fromY += 52;
  }

  const stampCx = cardX + cardW - 112;
  const stampCy = cardY + cardH - 148;
  ctx.save();
  ctx.beginPath();
  ctx.arc(stampCx, stampCy, 58, 0, Math.PI * 2);
  ctx.fillStyle = theme.stampBg;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.stamp;
  ctx.stroke();
  ctx.fillStyle = theme.stamp;
  ctx.font = '800 17px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('LÁ CHẮN', stampCx, stampCy - 10);
  ctx.fillText('XANH', stampCx, stampCy + 12);
  ctx.restore();

  // 10. Chân thiệp nguyên văn
  ctx.fillStyle = theme.muted;
  ctx.font = '700 25px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'top';
  const footerLines = wrapLines(ctx, lines[3] || '', MAX_TEXT_WIDTH - 120);
  let footerY = cardY + cardH - 82;
  for (const line of footerLines) {
    ctx.fillText(line, CARD_WIDTH / 2, footerY);
    footerY += 34;
  }
}


const GROUP_LABELS = {
  'tu-nhien': 'Tự nhiên',
  'ban-tong-hop': 'Bán tổng hợp',
  'tong-hop': 'Tổng hợp',
  'nup-bong': 'Núp bóng & Điện tử'
};

const GROUP_ICONS = {
  'tu-nhien': './assets/icons/thao-moc.svg',
  'ban-tong-hop': './assets/icons/bot.svg',
  'tong-hop': './assets/icons/thuoc-vien.svg',
  'nup-bong': './assets/icons/do-uong.svg'
};

const SVG_NS = 'http://www.w3.org/2000/svg';

const ICON_SHAPES = {
  question: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['path', { d: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3' }],
    ['path', { d: 'M12 17h.01' }]
  ],
  alert: [
    ['path', { d: 'm10.29 3.86-8.4 14.53A2 2 0 0 0 3.6 21h16.8a2 2 0 0 0 1.71-2.61l-8.4-14.53a2 2 0 0 0-3.42 0z' }],
    ['path', { d: 'M12 9v4' }],
    ['path', { d: 'M12 17h.01' }]
  ],
  shieldCheck: [
    ['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }],
    ['path', { d: 'm9 12 2 2 4-4' }]
  ],
  phone: [
    ['path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' }]
  ],
  card: [
    ['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }],
    ['path', { d: 'M7 9h10' }],
    ['path', { d: 'M7 13h6' }]
  ],
  chevronRight: [
    ['path', { d: 'm9 18 6-6-6-6' }]
  ],
  chevronDown: [
    ['path', { d: 'm6 9 6 6 6-6' }]
  ],
  refresh: [
    ['path', { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }],
    ['path', { d: 'M3 3v5h5' }]
  ],
  externalLink: [
    ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
    ['polyline', { points: '15 3 21 3 21 9' }],
    ['line', { x1: '10', y1: '14', x2: '21', y2: '3' }]
  ]
};

const QA_CATEGORIES = {
  'nhan-dien': { id: 'nhan-dien', label: 'Nhận diện ma túy' },
  'phap-luat': { id: 'phap-luat', label: 'Pháp luật & Xử phạt' },
  'tinh-huong': { id: 'tinh-huong', label: 'Tình huống thực tế' }
};

const FEATURED_QA_IDS = [
  'nuoc-vui-1',
  'pod-chill-1',
  'tem-giay-1',
  'pdf-th-2',
  'pl-luat-2025-1',
  'tinh-huong-lo-dung-1'
];

const FALLBACK_RECOVERY_IDS = [
  'tinh-huong-kiem-tra-1',
  'tinh-huong-bi-moi-1',
  'tinh-huong-duong-day-nong-1'
];

function svgIcon(name, size = 18) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const shapes = ICON_SHAPES[name] || [];
  for (const [tag, attrs] of shapes) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    svg.appendChild(node);
  }
  return svg;
}

// Hình minh họa cho câu trả lời dự phòng: biển dừng + điện thoại (nhắc "đừng thử, hãy báo").
const FALLBACK_ART_SHAPES = [
  ['ellipse', { cx: '110', cy: '112', rx: '90', ry: '6', fill: '#FFE4E6' }],
  ['path', { d: 'M48 18 h28 l20 20 v28 l-20 20 h-28 l-20 -20 v-28 z', fill: '#C81E2B', stroke: '#0F172A', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }],
  ['rect', { x: '40', y: '46', width: '44', height: '12', rx: '4', fill: '#FFFFFF' }],
  ['path', { d: 'M62 86 v24', stroke: '#0F172A', 'stroke-width': '4', 'stroke-linecap': 'round' }],
  ['rect', { x: '128', y: '20', width: '52', height: '92', rx: '10', fill: '#0F172A' }],
  ['rect', { x: '134', y: '30', width: '40', height: '72', rx: '5', fill: '#FFF1F2' }],
  ['circle', { cx: '154', cy: '58', r: '14', fill: '#C81E2B' }],
  ['path', { d: 'M148 55 q6 9 12 6', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '3', 'stroke-linecap': 'round' }],
  ['rect', { x: '142', y: '82', width: '24', height: '6', rx: '3', fill: '#F59E0B' }],
  ['path', { d: 'M192 40 a20 20 0 0 1 0 34', fill: 'none', stroke: '#E11D48', 'stroke-width': '4', 'stroke-linecap': 'round' }],
  ['path', { d: 'M202 30 a34 34 0 0 1 0 54', fill: 'none', stroke: '#E11D48', 'stroke-width': '4', 'stroke-linecap': 'round' }]
];

function fallbackArt() {
  const wrap = el('div', 'fallback-art');
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 220 120');
  svg.setAttribute('aria-hidden', 'true');
  for (const [tag, attrs] of FALLBACK_ART_SHAPES) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    svg.appendChild(node);
  }
  wrap.appendChild(svg);
  return wrap;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function getQaCategory(item) {
  if (item?.category && QA_CATEGORIES[item.category]) {
    return QA_CATEGORIES[item.category];
  }
  if (item?.typeId) return QA_CATEGORIES['nhan-dien'];
  return QA_CATEGORIES['tinh-huong'];
}

function createCategoryTag(cat) {
  const tag = el('span', 'qa-cat-tag', cat.label);
  tag.dataset.cat = cat.id;
  return tag;
}

function createAnswerBlocks(item) {
  const blocks = el('div', 'qa-blocks');

  const signsWrap = el('div', 'answer-block is-signs');
  const signsHead = el('div', 'answer-block-head');
  const signsIcon = el('span', 'answer-block-icon');
  signsIcon.appendChild(svgIcon('alert', 16));
  signsHead.appendChild(signsIcon);
  signsHead.appendChild(el('span', 'answer-label', 'Dấu hiệu nghi vấn'));
  signsWrap.appendChild(signsHead);
  signsWrap.appendChild(el('p', 'answer-text', item.signs));
  blocks.appendChild(signsWrap);

  const actionWrap = el('div', 'answer-block is-action');
  const actionHead = el('div', 'answer-block-head');
  const actionIcon = el('span', 'answer-block-icon');
  actionIcon.appendChild(svgIcon('shieldCheck', 16));
  actionHead.appendChild(actionIcon);
  actionHead.appendChild(el('span', 'answer-label', 'Việc nên làm'));
  actionWrap.appendChild(actionHead);
  actionWrap.appendChild(el('p', 'answer-text', item.action));
  blocks.appendChild(actionWrap);

  return blocks;
}

function createActionButton(tag, className, iconName, label) {
  const btn = el(tag, className);
  btn.appendChild(svgIcon(iconName, 18));
  btn.appendChild(el('span', null, label));
  return btn;
}

function getRelatedItems(item, qa, typeGroupMap) {
  const cat = getQaCategory(item, typeGroupMap);
  const sameType = item.typeId
    ? qa.filter((q) => q.id !== item.id && q.typeId === item.typeId)
    : [];
  const sameCat = qa.filter(
    (q) => q.id !== item.id && q.typeId !== item.typeId && getQaCategory(q, typeGroupMap).id === cat.id
  );
  return [...sameType, ...sameCat].slice(0, 3);
}

function hideLiveSuggest() {
  const box = document.getElementById('qa-live-suggest');
  if (box) {
    box.hidden = true;
    box.replaceChildren();
  }
}

function syncChipStates(query) {
  const normQuery = normalize(query);
  for (const chip of document.querySelectorAll('.chip-btn')) {
    const isActive = Boolean(normQuery) && normalize(chip.dataset.query || '') === normQuery;
    chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  }
}

function scrollToTypeCard(typeId) {
  const target = document.getElementById(`type-${typeId}`);
  if (!target) return;
  const allBtn = document.querySelector('.filter-btn[data-group="all"]');
  if (allBtn) allBtn.click();
  const toggleBtn = target.querySelector('.type-detail-toggle[aria-expanded="false"]');
  if (toggleBtn) toggleBtn.click();
  if (window.LTVMotion && typeof window.LTVMotion.smoothScrollToElement === 'function') {
    window.LTVMotion.smoothScrollToElement(target, { block: 'center' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  target.classList.add('is-highlighted');
  setTimeout(() => target.classList.remove('is-highlighted'), 2000);
}

function renderAssistant(query, qa, typeGroupMap, forcedItem = null) {
  const hint = document.getElementById('assistant-hint');
  const container = document.getElementById('assistant-result');
  const input = document.getElementById('query-input');
  const clearBtn = document.getElementById('query-clear-btn');

  hideLiveSuggest();
  syncChipStates(query);
  if (clearBtn) {
    clearBtn.hidden = !String(query || '').trim();
  }
  container.replaceChildren();

  const res = forcedItem ? { status: 'match', item: forcedItem } : findAnswer(query, qa);
  if (res.status === 'empty') {
    hint.hidden = false;
    return;
  }
  hint.hidden = true;

  const resetQuery = () => {
    input.value = '';
    renderAssistant('', qa, typeGroupMap);
    input.focus();
  };

  if (res.status === 'match') {
    const cat = getQaCategory(res.item, typeGroupMap);
    const box = el('div', 'answer-box');

    const head = el('div', 'qa-answer-head');
    const meta = el('div', 'qa-answer-meta');
    meta.appendChild(createCategoryTag(cat));
    meta.appendChild(el('span', 'qa-badge-sub', 'Câu trả lời nhanh'));
    head.appendChild(meta);

    const qRow = el('div', 'qa-question-row');
    const qBadge = el('span', 'qa-q-badge');
    qBadge.appendChild(svgIcon('question', 18));
    qRow.appendChild(qBadge);
    qRow.appendChild(el('h3', 'answer-question', res.item.question));
    head.appendChild(qRow);
    box.appendChild(head);

    const body = el('div', 'qa-answer-body');
    body.appendChild(createAnswerBlocks(res.item));

    const actions = el('div', 'answer-actions');
    const callJump = createActionButton('a', 'btn btn-danger', 'phone', 'Tới mục Đường dây nóng');
    callJump.href = '#sec-hotline';
    actions.appendChild(callJump);

    if (res.item.typeId) {
      const cardJump = createActionButton('button', 'btn btn-secondary', 'card', 'Xem thẻ cảnh báo chi tiết');
      cardJump.type = 'button';
      cardJump.addEventListener('click', () => scrollToTypeCard(res.item.typeId));
      actions.appendChild(cardJump);
    }

    const askAgainBtn = createActionButton('button', 'btn btn-ghost', 'refresh', 'Hỏi câu khác');
    askAgainBtn.type = 'button';
    askAgainBtn.addEventListener('click', resetQuery);
    actions.appendChild(askAgainBtn);
    body.appendChild(actions);

    const related = getRelatedItems(res.item, qa, typeGroupMap);
    if (related.length > 0) {
      const relWrap = el('div', 'qa-related');
      relWrap.appendChild(el('p', 'qa-sub-heading', 'Câu hỏi liên quan bạn có thể xem thêm:'));
      const relList = el('div', 'qa-related-list');
      for (const rel of related) {
        const relBtn = el('button', 'qa-related-btn');
        relBtn.type = 'button';
        relBtn.appendChild(el('span', null, rel.question));
        relBtn.appendChild(svgIcon('chevronRight', 18));
        relBtn.addEventListener('click', () => {
          input.value = rel.question;
          renderAssistant(rel.question, qa, typeGroupMap, rel);
        });
        relList.appendChild(relBtn);
      }
      relWrap.appendChild(relList);
      body.appendChild(relWrap);
    }

    box.appendChild(body);
    container.appendChild(box);
    return;
  }

  const box = el('div', 'answer-box is-fallback');
  const head = el('div', 'qa-answer-head');
  const meta = el('div', 'qa-answer-meta');
  const fallbackTag = el('span', 'qa-cat-tag', 'Lưu ý quan trọng');
  fallbackTag.dataset.cat = 'fallback';
  meta.appendChild(fallbackTag);
  head.appendChild(meta);

  const qRow = el('div', 'qa-question-row');
  const qBadge = el('span', 'qa-q-badge');
  qBadge.appendChild(svgIcon('alert', 18));
  qRow.appendChild(qBadge);
  qRow.appendChild(el('p', 'answer-question', FALLBACK_TEXT));
  head.appendChild(qRow);
  box.appendChild(head);

  const body = el('div', 'qa-answer-body');
  body.appendChild(fallbackArt());
  if (res.status === 'suggest' && Array.isArray(res.suggestions) && res.suggestions.length > 0) {
    const suggestWrap = el('div');
    suggestWrap.appendChild(el('p', 'qa-sub-heading', 'Có phải bạn muốn hỏi:'));
    const list = el('div', 'suggest-list');
    for (const item of res.suggestions) {
      const btn = el('button', 'suggest-btn');
      btn.type = 'button';
      btn.appendChild(el('span', null, item.question));
      btn.appendChild(svgIcon('chevronRight', 18));
      btn.addEventListener('click', () => {
        input.value = item.question;
        renderAssistant(item.question, qa, typeGroupMap, item);
      });
      list.appendChild(btn);
    }
    suggestWrap.appendChild(list);
    body.appendChild(suggestWrap);
  } else {
    const byId = new Map(qa.map((item) => [item.id, item]));
    const fallbackItems = FALLBACK_RECOVERY_IDS.map((id) => byId.get(id)).filter(Boolean);
    const recoveryList = fallbackItems.length > 0 ? fallbackItems : qa.slice(0, 3);
    if (recoveryList.length > 0) {
      const recWrap = el('div');
      recWrap.appendChild(el('p', 'qa-sub-heading', 'Bạn có thể xem nhanh vài tình huống hay gặp:'));
      const list = el('div', 'qa-related-list');
      for (const item of recoveryList) {
        const btn = el('button', 'fallback-suggest-btn');
        btn.type = 'button';
        btn.appendChild(el('span', null, item.question));
        btn.appendChild(svgIcon('chevronRight', 18));
        btn.addEventListener('click', () => {
          input.value = item.question;
          renderAssistant(item.question, qa, typeGroupMap, item);
        });
        list.appendChild(btn);
      }
      recWrap.appendChild(list);
      body.appendChild(recWrap);
    }
  }

  const actions = el('div', 'answer-actions');
  const callJump = createActionButton('a', 'btn btn-danger', 'phone', 'Tới mục Đường dây nóng');
  callJump.href = '#sec-hotline';
  actions.appendChild(callJump);

  const askAgainBtn = createActionButton('button', 'btn btn-ghost', 'refresh', 'Hỏi câu khác');
  askAgainBtn.type = 'button';
  askAgainBtn.addEventListener('click', resetQuery);
  actions.appendChild(askAgainBtn);

  body.appendChild(actions);
  box.appendChild(body);
  container.appendChild(box);
}

function setupLiveSuggest(input, clearBtn, qa, typeGroupMap) {
  const suggestBox = document.getElementById('qa-live-suggest');
  const searchWrap = input.closest('.search-wrap');

  const updateClearVisibility = () => {
    clearBtn.hidden = !input.value.trim();
  };

  const renderLive = () => {
    updateClearVisibility();
    const norm = normalize(input.value);
    if (norm.length < 2) {
      hideLiveSuggest();
      return;
    }

    const qTokens = norm.split(' ').filter(Boolean);
    const candidates = [];
    for (const item of qa) {
      const normQ = normalize(item.question);
      const normKws = (item.keywords || []).map(normalize);
      let rank = 0;
      if (normKws.some((k) => k === norm || k.includes(norm))) {
        rank = 3;
      } else if (normQ.includes(norm)) {
        rank = 2;
      } else if (qTokens.every((t) => normQ.includes(t) || normKws.some((k) => k.includes(t)))) {
        rank = 1;
      }
      if (rank > 0) {
        candidates.push({ item, rank });
      }
    }

    candidates.sort((a, b) => b.rank - a.rank);
    const top = candidates.slice(0, 4);
    if (top.length === 0) {
      hideLiveSuggest();
      return;
    }

    suggestBox.replaceChildren();
    suggestBox.appendChild(el('div', 'qa-live-head', 'Gợi ý nhanh khớp với từ bạn đang gõ'));
    for (const { item } of top) {
      const btn = el('button', 'qa-live-item');
      btn.type = 'button';
      const textWrap = el('span', 'qa-live-text');
      textWrap.appendChild(createCategoryTag(getQaCategory(item, typeGroupMap)));
      textWrap.appendChild(el('span', 'qa-live-q', item.question));
      btn.appendChild(textWrap);
      btn.appendChild(svgIcon('chevronRight', 18));
      btn.addEventListener('click', () => {
        input.value = item.question;
        renderAssistant(item.question, qa, typeGroupMap, item);
      });
      suggestBox.appendChild(btn);
    }
    suggestBox.hidden = false;
  };

  input.addEventListener('input', renderLive);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideLiveSuggest();
    }
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    hideLiveSuggest();
    renderAssistant('', qa, typeGroupMap);
    input.focus();
  });

  document.addEventListener('click', (e) => {
    if (searchWrap && !searchWrap.contains(e.target)) {
      hideLiveSuggest();
    }
  });
}

function setupQaLibrary(qa, typeGroupMap) {
  const tabRow = document.getElementById('qa-tab-row');
  const listEl = document.getElementById('qa-accordion-list');
  const statusEl = document.getElementById('qa-count-status');
  const moreWrap = document.getElementById('qa-more-wrap');
  if (!tabRow || !listEl || !statusEl || !moreWrap) return;

  const byId = new Map(qa.map((item) => [item.id, item]));
  const featuredItems = FEATURED_QA_IDS.map((id) => byId.get(id)).filter(Boolean);
  const featuredList = featuredItems.length >= 4 ? featuredItems : qa.slice(0, 6);

  const tabs = [
    { id: 'featured', label: 'Nổi bật' },
    { id: 'nhan-dien', label: 'Nhận diện ma túy' },
    { id: 'phap-luat', label: 'Pháp luật & Xử phạt' },
    { id: 'tinh-huong', label: 'Tình huống thực tế' },
    { id: 'all', label: `Tất cả (${qa.length})` }
  ];

  let activeTab = 'featured';
  let visibleCount = 6;
  const openIds = new Set();

  const getFiltered = () => {
    if (activeTab === 'featured') return featuredList;
    if (activeTab === 'all') return qa;
    return qa.filter((item) => getQaCategory(item, typeGroupMap).id === activeTab);
  };

  const renderList = (animate = false) => {
    const filtered = getFiltered();
    const shown = filtered.slice(0, visibleCount);

    statusEl.textContent = `Đang hiện ${shown.length} / ${filtered.length} câu hỏi`;
    listEl.replaceChildren();

    shown.forEach((item, idx) => {
      const isOpen = openIds.has(item.id);
      const cardClass = [
        'qa-item',
        isOpen ? 'is-open' : '',
        animate ? 'is-entering' : ''
      ].filter(Boolean).join(' ');
      const card = el('article', cardClass);
      if (animate) {
        card.style.animationDelay = `${Math.min(idx, 6) * 60}ms`;
        card.addEventListener(
          'animationend',
          () => {
            card.classList.remove('is-entering');
            card.style.animationDelay = '';
          },
          { once: true }
        );
      }
      const panelId = `qa-panel-${item.id}`;

      const trigger = el('button', 'qa-trigger');
      trigger.type = 'button';
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      trigger.setAttribute('aria-controls', panelId);

      const main = el('span', 'qa-trigger-main');
      main.appendChild(createCategoryTag(getQaCategory(item, typeGroupMap)));
      main.appendChild(el('span', 'qa-trigger-q', item.question));
      trigger.appendChild(main);

      const chev = el('span', 'qa-chevron-wrap');
      chev.appendChild(svgIcon('chevronDown', 18));
      trigger.appendChild(chev);

      const panel = el('div', 'qa-panel');
      panel.id = panelId;
      panel.hidden = !isOpen;
      panel.appendChild(createAnswerBlocks(item));

      const panelActions = el('div', 'qa-panel-actions');
      if (item.typeId) {
        const cardBtn = createActionButton('button', 'btn btn-secondary', 'card', 'Xem thẻ cảnh báo');
        cardBtn.type = 'button';
        cardBtn.addEventListener('click', () => scrollToTypeCard(item.typeId));
        panelActions.appendChild(cardBtn);
      }
      const hotLink = createActionButton('a', 'btn btn-danger', 'phone', 'Đường dây nóng');
      hotLink.href = '#sec-hotline';
      panelActions.appendChild(hotLink);
      panel.appendChild(panelActions);

      trigger.addEventListener('click', () => {
        const nextOpen = !openIds.has(item.id);
        if (nextOpen) {
          openIds.add(item.id);
        } else {
          openIds.delete(item.id);
        }
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        panel.hidden = !nextOpen;
        card.classList.toggle('is-open', nextOpen);
      });

      card.appendChild(trigger);
      card.appendChild(panel);
      listEl.appendChild(card);
    });

    moreWrap.replaceChildren();
    const remaining = filtered.length - shown.length;
    if (remaining > 0) {
      moreWrap.hidden = false;
      const moreBtn = el('button', 'btn btn-secondary qa-more-btn', `Xem thêm câu hỏi (còn ${remaining} câu)`);
      moreBtn.type = 'button';
      moreBtn.addEventListener('click', () => {
        visibleCount += 8;
        renderList(true);
      });
      moreWrap.appendChild(moreBtn);
    } else {
      moreWrap.hidden = true;
    }
  };

  tabRow.replaceChildren();
  for (const tab of tabs) {
    const btn = el('button', 'qa-tab-btn', tab.label);
    btn.type = 'button';
    btn.dataset.tab = tab.id;
    btn.setAttribute('aria-pressed', tab.id === activeTab ? 'true' : 'false');
    btn.addEventListener('click', () => {
      activeTab = tab.id;
      visibleCount = 6;
      for (const b of tabRow.querySelectorAll('.qa-tab-btn')) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      renderList(true);
    });
    tabRow.appendChild(btn);
  }

  renderList(false);
}

function renderTypes(types) {
  const grid = document.getElementById('types-grid');
  grid.replaceChildren();

  for (const item of types) {
    const card = el('article', 'type-card');
    card.id = `type-${item.id}`;
    card.dataset.group = item.group;

    if (item.image) {
      const media = el('div', 'type-media');
      const img = el('img', 'type-photo');
      img.src = item.image;
      img.alt = `Hình minh họa ${item.name}`;
      img.loading = 'lazy';
      media.appendChild(img);
      if (GROUP_LABELS[item.group]) {
        media.appendChild(el('span', 'type-group-pill', GROUP_LABELS[item.group]));
      }
      card.appendChild(media);
    }

    const head = el('div', 'type-head');
    if (!item.image) {
      const icon = el('img', 'type-icon');
      icon.src = GROUP_ICONS[item.group] || GROUP_ICONS['nup-bong'];
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');
      head.appendChild(icon);
    }

    head.appendChild(el('h3', 'type-name', item.name));
    if (!item.image && GROUP_LABELS[item.group]) {
      head.appendChild(el('span', 'type-group-pill', GROUP_LABELS[item.group]));
    }
    card.appendChild(head);

    const summaryBox = el('div', 'type-summary');
    const pSummary = el('p', 'type-summary-text');
    pSummary.appendChild(el('strong', null, 'Ngụy trang: '));
    pSummary.appendChild(document.createTextNode(item.disguise));
    summaryBox.appendChild(pSummary);
    card.appendChild(summaryBox);

    const extraId = `type-extra-${item.id}`;
    const toggleBtn = el('button', 'type-detail-toggle');
    toggleBtn.type = 'button';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', extraId);
    const toggleLabel = el('span', 'type-toggle-label', 'Xem chi tiết');
    const chevron = svgIcon('chevronDown', 18);
    chevron.classList.add('type-toggle-chevron');
    toggleBtn.appendChild(toggleLabel);
    toggleBtn.appendChild(chevron);
    card.appendChild(toggleBtn);

    const extra = el('div', 'type-extra');
    extra.id = extraId;
    extra.hidden = true;

    const pSigns = el('p', 'type-extra-block is-signs');
    pSigns.appendChild(el('strong', null, 'Dấu hiệu: '));
    pSigns.appendChild(document.createTextNode(item.signs));
    extra.appendChild(pSigns);

    const pHarm = el('p', 'type-extra-block is-harm');
    pHarm.appendChild(el('strong', null, 'Tác hại: '));
    pHarm.appendChild(document.createTextNode(item.harm));
    extra.appendChild(pHarm);

    const ref = el('a', 'ref-link');
    ref.href = item.refUrl;
    ref.target = '_blank';
    ref.rel = 'noopener noreferrer';
    ref.appendChild(el('span', null, `Nguồn: ${item.refName}`));
    ref.appendChild(svgIcon('externalLink', 15));
    extra.appendChild(ref);

    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      extra.hidden = !isOpen;
      card.classList.toggle('is-open', isOpen);
      toggleLabel.textContent = isOpen ? 'Thu gọn' : 'Xem chi tiết';
    });

    card.appendChild(extra);
    grid.appendChild(card);
  }
}

function setupFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      for (const b of buttons) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      let visibleIdx = 0;
      for (const card of document.querySelectorAll('.type-card')) {
        const show = group === 'all' || card.dataset.group === group;
        card.hidden = !show;
        card.classList.remove('is-filtering');
        if (show) {
          card.classList.add('is-visible');
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(visibleIdx, 8) * 50}ms`;
          card.classList.add('is-filtering');
          card.addEventListener(
            'animationend',
            () => {
              card.classList.remove('is-filtering');
              card.style.animationDelay = '';
            },
            { once: true }
          );
          visibleIdx += 1;
        }
      }
      if (window.LTVMotion && typeof window.LTVMotion.refreshAOS === 'function') {
        window.LTVMotion.refreshAOS();
      }
    });
  }
}

async function copyTextToClipboard(text) {
  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }
  if (!copied) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    ta.remove();
  }
  return copied;
}

function flashCopiedButton(btn) {
  if (!btn) return;
  btn.classList.add('is-copied');
  if (btn._copyTimer) clearTimeout(btn._copyTimer);
  btn._copyTimer = setTimeout(() => {
    btn.classList.remove('is-copied');
    btn._copyTimer = null;
  }, 1800);
}

function renderHotlineNoteLines(noteEl, rawNote) {
  if (!noteEl) return;
  const lines = String(rawNote || '')
    .split(/\s+[–—-]\s+|\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  noteEl.replaceChildren();
  if (lines.length === 0) {
    noteEl.hidden = true;
    return;
  }
  lines.forEach((line, idx) => {
    const formatted = idx > 0 ? line.charAt(0).toUpperCase() + line.slice(1) : line;
    const span = document.createElement('span');
    span.className = 'hotline-note-line';
    span.textContent = formatted;
    noteEl.appendChild(span);
  });
  noteEl.hidden = false;
}

function setupHotlineAndInbox(cfg) {
  const hotlineBtn = document.getElementById('hotline-btn');
  const hotlineNote = document.getElementById('hotline-note');
  const hotlineMetaBox = document.getElementById('hotline-meta-box');
  const hotlineNumberText = document.getElementById('hotline-number-text');
  const copyHotlineBtn = document.getElementById('copy-hotline-btn');
  const copyHotlineStatus = document.getElementById('copy-hotline-status');

  if (cfg?.hotline?.verified && cfg.hotline.number) {
    const telNum = cfg.hotline.tel || String(cfg.hotline.number).replace(/[^0-9+]/g, '');
    hotlineBtn.href = `tel:${telNum}`;
    hotlineBtn.removeAttribute('aria-disabled');
    hotlineBtn.textContent = cfg.hotline.label;
    renderHotlineNoteLines(hotlineNote, cfg.hotline.note);
    if (hotlineMetaBox && hotlineNumberText && copyHotlineBtn) {
      hotlineNumberText.textContent = cfg.hotline.number;
      hotlineMetaBox.hidden = false;
      copyHotlineBtn.onclick = async () => {
        const copied = await copyTextToClipboard(cfg.hotline.number);
        if (copied) flashCopiedButton(copyHotlineBtn);
        if (copyHotlineStatus) {
          copyHotlineStatus.textContent = copied
            ? `Đã sao chép số đường dây nóng: ${cfg.hotline.number}`
            : `Số đường dây nóng: ${cfg.hotline.number}`;
          copyHotlineStatus.hidden = false;
        }
      };
    }
  } else {
    hotlineBtn.removeAttribute('href');
    hotlineBtn.setAttribute('aria-disabled', 'true');
    hotlineBtn.textContent = 'Đường dây nóng đang được cập nhật';
    if (hotlineNote) hotlineNote.hidden = true;
    if (hotlineMetaBox) hotlineMetaBox.hidden = true;
    if (copyHotlineStatus) copyHotlineStatus.hidden = true;
  }

  const inboxBtn = document.getElementById('inbox-btn');
  const inboxMetaBox = document.getElementById('inbox-meta-box');
  const inboxEmailText = document.getElementById('inbox-email-text');
  const copyInboxBtn = document.getElementById('copy-inbox-btn');
  const copyInboxStatus = document.getElementById('copy-inbox-status');

  if (cfg?.inbox?.verified && cfg.inbox.url) {
    inboxBtn.href = cfg.inbox.url;
    inboxBtn.textContent = cfg.inbox.label;
    inboxBtn.hidden = false;
    if (String(cfg.inbox.url).startsWith('mailto:')) {
      inboxBtn.removeAttribute('target');
      inboxBtn.removeAttribute('rel');
    } else {
      inboxBtn.target = '_blank';
      inboxBtn.rel = 'noopener noreferrer';
    }
  } else {
    inboxBtn.hidden = true;
  }

  const email = cfg?.inbox?.email || (String(cfg?.inbox?.url || '').startsWith('mailto:') ? String(cfg.inbox.url).slice(7) : '');
  if (inboxMetaBox && inboxEmailText && copyInboxBtn) {
    if (cfg?.inbox?.verified && email) {
      inboxEmailText.textContent = email;
      inboxMetaBox.hidden = false;
      copyInboxBtn.onclick = async () => {
        const copied = await copyTextToClipboard(email);
        if (copied) flashCopiedButton(copyInboxBtn);
        if (copyInboxStatus) {
          copyInboxStatus.textContent = copied
            ? `Đã sao chép địa chỉ email: ${email}`
            : `Địa chỉ email: ${email}`;
          copyInboxStatus.hidden = false;
        }
      };
    } else {
      inboxMetaBox.hidden = true;
      if (copyInboxStatus) copyInboxStatus.hidden = true;
    }
  }
}

function countGraphemes(text) {
  const cleaned = cleanName(text);
  if (!cleaned) return 0;
  const segmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' });
  return [...segmenter.segment(cleaned)].length;
}

function spawnSparkles(anchor) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  const rect = anchor.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const palette = ['#1D4ED8', '#0EA5E9', '#10B981', '#F59E0B', '#E11D48'];

  const layer = document.createElement('div');
  layer.className = 'sparkle-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  for (let i = 0; i < 14; i++) {
    const dot = document.createElement('span');
    dot.className = 'sparkle-dot';
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
    const dist = 46 + Math.random() * 72;
    dot.style.left = `${originX}px`;
    dot.style.top = `${originY}px`;
    dot.style.backgroundColor = palette[i % palette.length];
    dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    dot.style.setProperty('--dy', `${Math.sin(angle) * dist - 28}px`);
    dot.style.setProperty('--rot', `${Math.round(Math.random() * 360 - 180)}deg`);
    layer.appendChild(dot);
  }
  setTimeout(() => layer.remove(), 1150);
}

const CARD_ARTWORKS = {
  'ban-than': 'data:image/jpeg;base64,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',
  'ngon-duoc': 'data:image/jpeg;base64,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',
  'la-chan': 'data:image/jpeg;base64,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'
};

function setupCardBuilder() {
  const fromInput = document.getElementById('from-name');
  const toInput = document.getElementById('to-name');
  const fromCount = document.getElementById('from-count');
  const toCount = document.getElementById('to-count');
  const canvas = document.getElementById('card-canvas');
  const stage = document.getElementById('card-stage');
  const shareBtn = document.getElementById('share-card-btn');
  const shareStatus = document.getElementById('card-share-status');
  const themeBtns = document.querySelectorAll('.theme-btn');
  const artBtns = document.querySelectorAll('.art-btn');
  const photoInput = document.getElementById('card-photo-input');
  const photoClearBtn = document.getElementById('card-photo-clear');

  let activeTheme = 'wave';
  let activeArtKey = 'ban-than';
  let artLockedByUser = false;
  let customPhotoImg = null;
  let customPhotoUrl = null;

  const logo = new Image();
  let logoReady = false;

  const artCache = new Map();
  const artReady = new Set();

  const updateCounters = () => {
    if (fromCount) fromCount.textContent = `${countGraphemes(fromInput.value)}/30`;
    if (toCount) toCount.textContent = `${countGraphemes(toInput.value)}/30`;
  };

  const syncArtButtons = () => {
    for (const btn of artBtns) {
      const pressed = !customPhotoImg && btn.dataset.art === activeArtKey;
      btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  };

  const getActiveArtwork = () => {
    if (customPhotoImg) return customPhotoImg;
    if (activeArtKey === 'logo') return null;
    if (artReady.has(activeArtKey)) return artCache.get(activeArtKey) || null;
    return null;
  };

  const popCanvas = () => {
    canvas.classList.remove('is-pop');
    void canvas.offsetWidth;
    canvas.classList.add('is-pop');
  };

  const redraw = () => {
    updateCounters();
    const lines = cardLines(fromInput.value, toInput.value);
    drawCard(canvas, lines, logoReady ? logo : null, activeTheme, getActiveArtwork());
  };

  logo.onload = () => {
    logoReady = true;
    redraw();
  };
  logo.src = './assets/logo.jpg';

  for (const [key, src] of Object.entries(CARD_ARTWORKS)) {
    const img = new Image();
    img.onload = () => {
      artReady.add(key);
      if (!customPhotoImg && activeArtKey === key) redraw();
    };
    img.src = src;
    artCache.set(key, img);
  }

  syncArtButtons();
  redraw();

  for (const btn of themeBtns) {
    btn.addEventListener('click', () => {
      activeTheme = btn.dataset.theme || 'wave';
      for (const b of themeBtns) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      if (stage) stage.dataset.theme = activeTheme;
      if (!customPhotoImg && !artLockedByUser) {
        activeArtKey = CARD_THEMES[activeTheme]?.defaultArt || 'ban-than';
        syncArtButtons();
      }
      redraw();
      popCanvas();
    });
  }

  for (const btn of artBtns) {
    btn.addEventListener('click', () => {
      if (customPhotoUrl) {
        URL.revokeObjectURL(customPhotoUrl);
        customPhotoUrl = null;
      }
      customPhotoImg = null;
      if (photoInput) photoInput.value = '';
      if (photoClearBtn) photoClearBtn.hidden = true;
      activeArtKey = btn.dataset.art || 'ban-than';
      artLockedByUser = true;
      syncArtButtons();
      redraw();
      popCanvas();
    });
  }

  if (photoInput) {
    photoInput.addEventListener('change', () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      const nextUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        if (customPhotoUrl) URL.revokeObjectURL(customPhotoUrl);
        customPhotoUrl = nextUrl;
        customPhotoImg = img;
        if (photoClearBtn) photoClearBtn.hidden = false;
        syncArtButtons();
        redraw();
        popCanvas();
      };
      img.onerror = () => {
        URL.revokeObjectURL(nextUrl);
      };
      img.src = nextUrl;
    });
  }

  if (photoClearBtn) {
    photoClearBtn.addEventListener('click', () => {
      if (customPhotoUrl) {
        URL.revokeObjectURL(customPhotoUrl);
        customPhotoUrl = null;
      }
      customPhotoImg = null;
      if (photoInput) photoInput.value = '';
      photoClearBtn.hidden = true;
      syncArtButtons();
      redraw();
      popCanvas();
    });
  }

  fromInput.addEventListener('input', redraw);
  toInput.addEventListener('input', redraw);

  shareBtn.addEventListener('click', () => {
    redraw();
    if (!window.LTVMotion || typeof window.LTVMotion.burstConfetti !== 'function' || !window.LTVMotion.burstConfetti(shareBtn)) {
      spawnSparkles(shareBtn);
    }
    if (shareStatus) {
      shareStatus.textContent = 'Đã tải xuống ảnh thiệp cam kết về máy.';
      shareStatus.hidden = false;
    }
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'thiep-cam-ket.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  });
}

async function init() {
  setupCardBuilder();

  const qa = EMBEDDED_QA;
  const types = EMBEDDED_TYPES;
  const cfg = EMBEDDED_CONFIG;

  const heroQaCount = document.getElementById('hero-qa-count');
  if (heroQaCount) {
    heroQaCount.textContent = `${qa.length} tình huống`;
  }
  for (const node of document.querySelectorAll('[data-qa-total]')) {
    node.textContent = String(qa.length);
  }
  const assistantQaCount = document.getElementById('assistant-qa-count');
  if (assistantQaCount) {
    assistantQaCount.textContent = `${qa.length} câu hỏi thường gặp`;
  }

  const typeGroupMap = new Map(types.map((t) => [t.id, t.group]));

  const form = document.getElementById('query-form');
  const input = document.getElementById('query-input');
  const clearBtn = document.getElementById('query-clear-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    renderAssistant(input.value, qa, typeGroupMap);
  });

  for (const chip of document.querySelectorAll('.chip-btn')) {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.query || '';
      renderAssistant(input.value, qa, typeGroupMap);
    });
  }

  setupLiveSuggest(input, clearBtn, qa, typeGroupMap);
  setupQaLibrary(qa, typeGroupMap);
  renderTypes(types);
  setupFilters();
  setupHotlineAndInbox(cfg);
  if (window.LTVMotion) {
    if (typeof window.LTVMotion.refreshAOS === 'function') window.LTVMotion.refreshAOS();
    if (typeof window.LTVMotion.animateCounters === 'function') window.LTVMotion.animateCounters();
  }
}

init();


})();
