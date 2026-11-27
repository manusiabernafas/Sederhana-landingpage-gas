/**
 * Backend Google Apps Script (Code.gs)
 * Menghandle penyajian halaman HTML Landing Page Vintage Grid
 * serta pemrosesan form pendaftaran / newsletter sederhana.
 */

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Arsip Klasik & Studio — Vintage Grid')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Fungsi backend sederhana untuk memproses input form dari klien
 */
function simpanPesan(data) {
  try {
    // Simulasi penyimpanan data (bisa dihubungkan ke SpreadsheetApp)
    // const ss = SpreadsheetApp.openById('ID_SPREADSHEET_ANDA');
    // ss.getActiveSheet().appendRow([new Date(), data.nama, data.email, data.pesan]);
    
    Logger.log('Data diterima: ' + JSON.stringify(data));
    return {
      status: 'sukses',
      pesan: 'Terima kasih, ' + data.nama + '! Pesan Anda telah dicatat dalam arsip kami.'
    };
  } catch (err) {
    return {
      status: 'gagal',
      pesan: 'Terjadi kesalahan: ' + err.toString()
    };
  }
}
