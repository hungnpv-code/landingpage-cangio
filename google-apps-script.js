/**
 * HƯỚNG DẪN CÀI ĐẶT:
 * 1. Truy cập https://script.google.com/
 * 2. Tạo dự án mới và dán mã nguồn này vào.
 * 3. Nhấn "Triển khai" (Deploy) -> "Triển khai mới" (New deployment).
 * 4. Chọn loại là "Ứng dụng web" (Web app).
 * 5. Cấu hình:
 *    - Mô tả: Đồng bộ dữ liệu Vinhomes Cần Giờ
 *    - Thực thi dưới danh nghĩa: Tôi (Email của bạn)
 *    - Ai có quyền truy cập: Mọi người (Anyone) - Điều này quan trọng để React app có thể gửi dữ liệu.
 * 6. Sao chép "URL ứng dụng web" và dán vào file .env của bạn với biến VITE_GOOGLE_SCRIPT_URL.
 */

function doPost(e) {
  try {
    var sheetId = "1HIIXPk6ovfq_NTarflji31vu0hEUM2lVrmm7mWqpyG8";
    var sheetName = "DATAVIN";
    var ss = SpreadsheetApp.openById(sheetId);
    var sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({ "result": "error", "message": "Sheet name not found" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var data = JSON.parse(e.postData.contents);
    
    // Thêm dòng mới vào sheet
    // Cột A: Thời gian, B: Họ và tên, C: Số điện thoại, D: Email
    sheet.appendRow([
      new Date(),
      data.fullName,
      data.phone,
      data.email
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Google Apps Script is running. Use POST to submit data.");
}
