// Câu mẫu Toán học kỳ II (tự soạn, không lấy từ đề của Bình). Muốn thêm câu có hình 3D: thêm vào DE và HINH3D theo đúng dạng này.
(() => {
  const ps = (t, m) => `<span class="ps"><span>${t}</span><span>${m}</span></span>`, a = 2, s = a * Math.sqrt(3);
  window.DE = [{ id: 'mau-3d-1', de: 1, no: 1, part: 1, text: 'Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA vuông góc với mặt phẳng (ABCD) và SA = a√3. Khoảng cách từ điểm A đến mặt phẳng (SBC) bằng',
    options: [ps('a', '2') + '.', ps('a√3', '2') + '.', ps('a√3', '3') + '.', 'a√3.'], key: 'B', why: 'Kẻ AH ⊥ SB tại H thì AH ⊥ (SBC), nên khoảng cách cần tìm là AH = ' + ps('a√3', '2') + '.' }];
  window.HINH3D = { 'mau-3d-1': {
    ten: 'Hình chóp S.ABCD, SA vuông góc với đáy', tam: [.95, .95, 1.55], goc: [-.55, .3], xa: 11.2,
    diem: { A: [0, 0, 0], B: [a, 0, 0], C: [a, a, 0], D: [0, a, 0], S: [0, 0, s], H: { p: [.75 * a, 0, s / 4], tu: 3, loai: 'dung' } }, // H chia SB: BH = AB² : SB = SB : 4
    mat: ['ABCD', 'SAB', 'SBC', 'SCD', 'SDA'],
    doan: [['AB', 'de'], ['BC', 'de'], ['CD', 'de'], ['DA', 'de'], ['SA', 'de'], ['SB', 'de'], ['SC', 'de'], ['SD', 'de'], ['AH', 'dung', 3]],
    vuong: [['SAB', 'de'], ['SAD', 'de'], ['ABC', 'dung', 2], ['AHB', 'dung', 3]],
    buoc: [
      { ten: 'Đọc đề trên hình', sang: ['SA', 'SAB', 'SAD', 'AB', 'BC', 'CD', 'DA'], mat: { ABCD: 'mat' }, goc: [-.55, .32], html: 'SA ⊥ (ABCD) nên SA vuông góc với mọi đường thẳng nằm trong đáy, trong đó có AB và BC. Muốn tìm khoảng cách từ A đến (SBC), ta cần một đoạn thẳng đi từ A và vuông góc với cả mặt (SBC).' },
      { ten: 'Chứng minh BC ⊥ (SAB)', sang: ['BC', 'AB', 'SA', 'ABC'], doi: { BC: 'dung' }, mat: { SAB: 'mat' }, goc: [.62, .34], html: 'BC ⊥ AB vì đáy là hình vuông.<br>BC ⊥ SA vì SA ⊥ (ABCD).<br>AB và SA cắt nhau tại A, cùng nằm trong (SAB), nên BC ⊥ (SAB).<br>Vì vậy BC vuông góc với mọi đường nằm trong (SAB).' },
      { ten: 'Dựng AH ⊥ SB', sang: ['AH', 'AHB', 'SB', 'BC'], doi: { BC: 'dung' }, mat: { SBC: 'dung' }, goc: [.2, .2], html: 'Trong mặt phẳng (SAB), kẻ AH ⊥ SB tại H.<br>AH nằm trong (SAB) nên theo bước 2, BC ⊥ AH.<br>AH vuông góc với SB và BC, hai đường cắt nhau của (SBC), nên AH ⊥ (SBC).<br>Khoảng cách cần tìm chính là đoạn AH.' },
      { ten: 'Tính AH', sang: ['AH', 'SA', 'AB', 'SB', 'AHB'], doi: { AH: 'kq', AHB: 'kq' }, mat: { SAB: 'kq' }, goc: [0, .1], html: 'Tam giác SAB vuông tại A, AH là đường cao:<br>' + ps('1', 'AH²') + ' = ' + ps('1', 'SA²') + ' + ' + ps('1', 'AB²') + ' = ' + ps('1', '3a²') + ' + ' + ps('1', 'a²') + ' = ' + ps('4', '3a²') + '<br>Suy ra AH² = ' + ps('3a²', '4') + ', nên AH = ' + ps('a√3', '2') + '.<br>Chọn đáp án B.' }]
  } };
  // kiểm tra số: AH ⊥ SB, AH ⊥ BC và độ dài đúng đáp án
  const v = (p, q) => p.map((x, i) => q[i] - x), d = window.HINH3D['mau-3d-1'].diem, nhan = (p, q) => p.reduce((t, x, i) => t + x * q[i], 0), ah = v(d.A, d.H.p);
  console.assert(Math.abs(nhan(ah, v(d.S, d.B))) < 1e-9 && Math.abs(nhan(ah, v(d.B, d.C))) < 1e-9 && Math.abs(Math.hypot(...ah) - a * Math.sqrt(3) / 2) < 1e-9, 'câu mẫu Toán sai số');
})();
