/* Mỗi câu giữ số thứ tự riêng của đề in. Phần giải thích và lưu ý tách khỏi đề. */
(() => {
  const questions = [];
  function q(de, no, text, options, key, why, extra={}) {
    const part = extra.tf ? 2 : 1;
    questions.push({id: de+'-'+part+'-'+no, de, no, part, text, options, key, why, ...extra});
  }
  function de15(de) {
    const first = de === 1;
    q(de,7, 'Cho bốn điểm A, B, C, D không cùng nằm trong một mặt phẳng. Trên AB, AD lần lượt lấy các điểm M và N sao cho MN cắt BD tại I. Điểm I không thuộc mặt phẳng nào sau đây'+(first?':':''),
      ['(BCD).','(ABD).','(CMN).','(ACD).'],'D',
      'I nằm trên BD nên thuộc cả (BCD) và (ABD). I cũng thuộc MN nên thuộc (CMN). Đường thẳng BD chỉ gặp (ACD) tại D, trong khi I khác D.');
    q(de,8,'Trong các khẳng định sau, khẳng định nào đúng?',
      ['Qua 2 điểm phân biệt có duy nhất một mặt phẳng.','Qua 3 điểm phân biệt bất kì có duy nhất một mặt phẳng.','Qua 3 điểm không thẳng hàng có duy nhất một mặt phẳng.','Qua 4 điểm phân biệt bất kì có duy nhất một mặt phẳng.'],'C',
      'Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng. Ba điểm phân biệt vẫn có thể thẳng hàng, còn bốn điểm có thể không đồng phẳng.');
    q(de,9,'Cho 4 điểm không đồng phẳng A, B, C, D. Gọi I, K lần lượt là trung điểm của AD và BC. Giao tuyến của '+(first?'IBC và KAD':'(IBC) và (KAD)')+' là:',
      ['IK.','BC.','AK.','DK.'],'A',
      'I thuộc AD nên thuộc (KAD). K thuộc BC nên thuộc (IBC). Hai điểm chung phân biệt I và K xác định giao tuyến IK.');
    q(de,10,'Cho tứ diện ABCD. Gọi G là trọng tâm của tam giác ABD, Q thuộc cạnh AB sao cho AQ = 2QB, P là trung điểm của AB. Khẳng định nào sau đây đúng?',
      first?['MN // BCD.','GQ // BCD.','MN cắt BCD.','Q thuộc mặt phẳng CDP.']:['MN // (BCD).','GQ // (BCD).','MN cắt (BCD).','Q thuộc mặt phẳng (CDP).'],'B',
      'Gọi T là trung điểm BD. Trong tam giác ABT, ta có AG/AT = AQ/AB = 2/3 nên GQ // BT. Vì BT nằm trên BD và Q không thuộc (BCD), suy ra GQ // (BCD).',
      {note:'Đề in dùng M, N ở A và C nhưng chưa định nghĩa hai điểm này.'});
    q(de,11,'Cho hình chóp S.ABCD có đáy là hình bình hành. Các điểm I, J lần lượt là trọng tâm các tam giác SAB, SAD. M là trung điểm CD. Chọn mệnh đề đúng trong các mệnh đề sau:',
      ['IJ // (SCD).','IJ // (SBM).','IJ // (SBC).','IJ // (SBD).'],'D',
      'Gọi T là trung điểm SA. Trong tam giác TBD, hai trọng tâm I, J thỏa TI/TB = TJ/TD = 1/3. Suy ra IJ // BD. Vì I không thuộc (SBD), ta có IJ // (SBD).',
      first?{note:'Sau lựa chọn D, bản in còn cụm “Cho hình chóp” ngay trước câu 12.'}:{});
    q(de,12,'Cho hình chóp tứ giác S.ABCD. Gọi M và N lần lượt là trung điểm của SA và SC. Khẳng định nào sau đây đúng?',
      ['MN // (SBC).','MN // (SAB).','MN // (SCD).','MN // (ABCD).'],'D',
      'MN là đường trung bình của tam giác SAC nên MN // AC. Mặt phẳng (SAC) cắt đáy theo AC, vì vậy MN // (ABCD).',{fig:'midAC'});
  }
  function de24(de) {
    q(de,7,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Gọi d là giao tuyến của hai mặt phẳng (SAD) và (SBC). Khẳng định nào sau đây đúng?',
      ['d qua S và song song với BD.','d qua S và song song với BC.','d qua S và song song với DC.','d qua S và song song với AB.'],'B',
      'Hai mặt phẳng cùng đi qua S và lần lượt chứa AD, BC song song với nhau. Đường thẳng qua S song song với BC nằm trong cả hai mặt phẳng.');
    q(de,8,'Cho hai đường thẳng a và b trong không gian. Có bao nhiêu vị trí tương đối giữa a và b?',
      ['3.','1.','4.','2.'],'C',
      'Nếu đồng phẳng, hai đường thẳng có thể trùng nhau, song song hoặc cắt nhau. Nếu không đồng phẳng, chúng chéo nhau. Tổng cộng có 4 vị trí.');
    q(de,9,'Cho hình chóp S.ABCD có AC và BD cắt nhau tại O. Mệnh đề nào sau đây sai?',
      ['(SAB) ∩ (ACD) = SA.','(SBC) ∩ (SBD) = SB.','(SCD) ∩ (SBD) = SD.','(SAC) ∩ (SBD) = SO.'],'A',
      'Mặt phẳng (ACD) là mặt đáy. Hai điểm A và B cùng thuộc đáy và (SAB), nên giao tuyến là AB. Đỉnh S nằm ngoài đáy.');
    q(de,10,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Trong các khẳng định dưới đây, khẳng định nào đúng',
      ['Hai đường thẳng AB, SD chéo nhau.','Hai đường thẳng SB, SD chéo nhau.','Hai đường thẳng SC, AD cắt nhau.','Hai đường thẳng AB, CD cắt nhau.'],'A',
      'Nếu AB và SD đồng phẳng thì mặt phẳng đó chứa A, B, D nên chính là mặt đáy. Điều này buộc S thuộc đáy, vô lý. Vậy AB và SD chéo nhau.');
    q(de,11,'Cho hai đường thẳng chéo nhau. Có bao nhiêu mặt phẳng chứa đường này và song song với đường kia?',
      ['Vô số.','0.','1.','2.'],'C',
      'Qua một điểm của đường thứ nhất, kẻ một đường song song với đường thứ hai. Hai đường cắt nhau vừa có xác định duy nhất mặt phẳng cần tìm.');
    q(de,12,'Cho hình chóp S.ABCD với điểm M là trung điểm BC. Gọi G là trọng tâm tam giác ABC. Mệnh đề nào sau đây sai?',
      ['G ∈ (BCD).','G ∈ (ACD).','G ∈ (SCB).','G ∈ (SAM).'],'C',
      'G nằm trên trung tuyến AM nên thuộc (SAM) và mặt đáy. Mặt phẳng (SCB) chỉ cắt đáy theo BC, mà G không nằm trên BC.');
  }
  de15(1);
  de24(2);
  q(3,9,'Cho tứ diện ABCD. Gọi I, J lần lượt là trọng tâm các tam giác ABC và ABD. Chọn khẳng định đúng trong các khẳng định sau?',
    ['IJ song song với CD.','U song song với AB.','IJ chéo CD.','IJ cắt AB.'],'A',
    'Gọi T là trung điểm AB. Ta có TI/TC = TJ/TD = 1/3. Trong tam giác TCD, theo định lí Thalès đảo, IJ // CD.',{note:'Phương án B in chữ U. Đề không định nghĩa U.'});
  q(3,10,'Chọn khẳng định sai trong các khẳng định sau.',
    ['Qua ba điểm phân biệt xác định được một và chỉ một mặt phẳng.','Qua hai đường thẳng phân biệt cắt nhau xác định được một và chỉ một mặt phẳng.','Qua hai đường thẳng phân biệt và song song xác định được một và chỉ một mặt phẳng.','Qua một điểm nằm ngoài một đường thẳng xác định được một và chỉ một mặt phẳng.'],'A',
    'Nếu ba điểm phân biệt cùng nằm trên một đường thẳng thì mọi mặt phẳng chứa đường thẳng ấy đều chứa cả ba điểm. Cần thêm điều kiện ba điểm không thẳng hàng.');
  q(3,11,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Gọi d là giao tuyến của hai mặt phẳng (SAC) và (SBD). Khẳng định nào sau đây đúng?',
    ['d qua S và song song với AC.','d qua S và A.','d qua S và giao điểm AC và BD.','d qua S và song song với BD.'],'C',
    'Gọi O là giao điểm AC và BD. Cả S lẫn O đều thuộc (SAC) và (SBD), nên d là đường thẳng SO.');
  q(3,12,'Cho đường thẳng a nằm trong mặt phẳng (α). Giả sử đường thẳng b ⊄ (α). Mệnh đề nào sau đây đúng?',
    ['Nếu b ∥ (α) thì b ∥ a.','Nếu b cắt (α) thì b cắt a.','Nếu b ∥ a thì b ∥ (α).','Nếu b ∥ α và β chứa b thì β sẽ cắt (α) theo giao tuyến là đường thẳng song song với b.'],'C',
    'Đường thẳng b không nằm trong (α) và song song với a nằm trong (α), nên b ∥ (α). Ở D, mặt phẳng β cũng có thể song song với (α).');
  de24(4);
  de15(5);
  q(6,7,'Cho hai mặt phẳng (α) và (β) lần lượt chứa hai đường thẳng song song a và b. Giao tuyến của hai mặt phẳng (α) và mặt phẳng (β) là một đường thẳng',
    ['Song song với a và b.','Song song với a.','Song song với b.','Song song hoặc trùng với một trong hai đường a và b.'],'D',
    'Giao tuyến có cùng phương với a và b. Nếu một mặt phẳng chứa cả hai đường thì giao tuyến có thể trùng với một trong hai đường. D bao quát cả trường hợp này.');
  q(6,8,'Cho hình hộp ABCD.A′B′C′D′ có hình vẽ dưới đây.\nGiao tuyến của mặt phẳng (AB′D′) và mặt phẳng (AB′C′D) là đường thẳng nào?',
    ['B′D′.','B′D.','AB′.','AD′.'],'C',
    'A và B′ là hai điểm phân biệt cùng thuộc hai mặt phẳng đã cho. Giao tuyến là đường thẳng AB′.',{fig:'box'});
  q(6,9,'Cho tứ diện ABCD. Gọi G là trọng tâm của tam giác BCD. Giao tuyến của mặt phẳng (ACD) và (GAB) là',
    ['AK (K là hình chiếu của C trên BD).','AN (N là trung điểm của CD).','AH (H là hình chiếu của B trên CD).','AM (M là trung điểm của AB).'],'B',
    'Gọi N là trung điểm CD. Vì G là trọng tâm tam giác BCD nên B, G, N thẳng hàng. N thuộc (GAB) và (ACD). Điểm chung còn lại là A.');
  q(6,10,'Trong không gian, phát biểu nào sau đây đúng?',
    ['Hai đường thẳng song song là hai đường thẳng đồng phẳng và không có điểm chung.','Hai đường thẳng song song là hai đường thẳng không có điểm chung.','Hai đường thẳng song song là hai đường thẳng không cắt nhau.','Hai đường thẳng song song là hai đường thẳng đồng phẳng.'],'A',
    'Hai đường thẳng song song phải cùng nằm trong một mặt phẳng và không có điểm chung. Hai đường chéo nhau cũng không có điểm chung.');
  q(6,11,'Cho hình vẽ sau, khẳng định nào sau đây sai?',
    ['MN // (BCD).','MP // (BCD).','NP // (BCD).','MP // (ABD).'],'D',
    'Ba điểm M, N, P là trung điểm ba cạnh xuất phát từ A. Các đường trung bình MN, MP, NP đều song song với mặt đáy (BCD). M thuộc (ABD) nên MP có điểm chung với (ABD).',{fig:'tetra'});
  q(6,12,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành tâm O. Gọi M, N, I theo thứ tự là trung điểm của SA, SD và AB (hình vẽ dưới). Khẳng định nào sau đây đúng?',
    ['MN // (OPM).','MN // (SBC).','(PON) ∩ (MNP) = NP.','PM // (SBD).'],'B',
    'MN là đường trung bình của tam giác SAD nên MN // AD // BC. Vì M không thuộc (SBC), suy ra MN // (SBC).',
    {fig:'mismatch',also:'D',note:'Lời dẫn in I, hình và các phương án lại dùng P. B đúng theo lời dẫn. Nếu P chính là trung điểm AB thì PM // SB và P không thuộc (SBD), nên D cũng đúng. Khi đó OP // MN, hai mặt phẳng ở C trùng nhau.'});
  q(7,9,'Cho hình chóp S.ABCD, gọi O là giao điểm của AC và BD. Giao tuyến của hai mặt phẳng (SAC) và (SBD) là đường thẳng',
    ['SA.','SB.','SC.','SO.'],'D',
    'O thuộc cả AC và BD, nên O là điểm chung của (SAC) và (SBD). Hai mặt phẳng còn có điểm chung S. Giao tuyến là SO.',{fig:'diagonals'});
  q(7,10,'Trong các mệnh đề sau, có bao nhiêu mệnh đề đúng?\n(1) Qua hai đường thẳng song song, xác định duy nhất một mặt phẳng.\n(2) Qua hai đường thẳng cắt nhau, xác định duy nhất một mặt phẳng.\n(3) Qua hai đường thẳng trùng nhau, xác định duy nhất một mặt phẳng.\n(4) Qua một điểm và một đường thẳng, xác định duy nhất một mặt phẳng.',
    ['2.','3.','1.','4.'],'A',
    'Hai mệnh đề (1), (2) đúng. Ở (3), có vô số mặt phẳng chứa một đường thẳng. Ở (4), điểm đã cho có thể nằm trên đường thẳng, nên chưa đủ điều kiện để xác định duy nhất một mặt phẳng.');
  q(7,11,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Gọi I, J, E, F lần lượt là trung điểm của SA, SB, SC, SD. Trong các đường thẳng sau, đường thẳng nào không song song với IJ?',
    ['EF.','AD.','AB.','DC.'],'B',
    'Trong tam giác SAB, IJ // AB. Tương tự EF // DC. Vì AB // DC, ba đường EF, AB, DC đều song song với IJ. Còn AD cắt AB tại A.',{fig:'section'});
  q(7,12,'Cho hình chóp S.ABCD có đáy ABCD là hình thang đáy lớn AD. Các điểm M, N lần lượt là trung điểm của các cạnh SA, SD. Khi đó, đường thẳng MN song song với mặt phẳng nào dưới đây?',
    ['(SAC).','(SBD).','(SBC).','(SCD).'],'C',
    'MN // AD do MN là đường trung bình của tam giác SAD. Hai đáy AD và BC song song nên MN // BC. Vì MN không nằm trong (SBC), suy ra MN // (SBC).',{fig:'trapezoid'});
  q(8,1,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Gọi H là điểm bất kỳ trên cạnh SA. Khẳng định nào sau đây sai?',
    ['H ∈ (SAB).','H ∈ (SAC).','H ∈ (SAD).','H ∈ (SBC).'],'D',
    'Ba mặt phẳng đầu đều chứa SA. Mặt phẳng (SBC) chỉ gặp SA tại S nên không chứa một điểm H bất kỳ trên SA.');
  q(8,2,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành tâm O. Gọi M là trung điểm của cạnh SD. Đường thẳng OM song song với mặt phẳng nào sau đây?',
    ['Mặt phẳng (SBC).','Mặt phẳng (SAD).','Mặt phẳng (SCD).','Mặt phẳng (ABD).'],'A',
    'O là trung điểm BD và M là trung điểm SD. Trong tam giác SBD, OM // SB. Vì O không thuộc (SBC) nên OM // (SBC).');
  q(8,3,'Cho tứ diện ABCD có I là trung điểm của cạnh CD. Khẳng định nào sau đây sai?',
    ['BC và AI cắt nhau.','I thuộc mặt phẳng (BCD).','AB và CD chéo nhau.','AB và AI cắt nhau.'],'A',
    'AI chỉ cắt mặt phẳng (BCD) tại I, trong khi I không thuộc BC. Vậy AI và BC không cắt nhau.');
  q(8,6,'Cho hình chóp S.ABCD có AC và BD cắt nhau tại O. Mệnh đề nào sau đây sai?',
    ['(SAC) ∩ (SBD) = SO.','(SCD) ∩ (SOB) = SD.','(SAB) ∩ (ABCD) = SA.','(SBC) ∩ (SDB) = SB.'],'C',
    'A và B cùng thuộc (SAB) và mặt đáy. Giao tuyến phải là AB. Đỉnh S không thuộc (ABCD).');
  q(8,8,'Trong các khẳng định dưới đây, khẳng định nào sau đây sai?',
    ['Hai đường thẳng gọi là chéo nhau nếu chúng không đồng phẳng.','Hai đường thẳng phân biệt không có điểm chung thì chéo nhau.','Hai đường thẳng gọi là song song nếu chúng nằm trong cùng một mặt phẳng và không có điểm chung.','Hai đường thẳng chéo nhau thì không có điểm chung.'],'B',
    'Hai đường thẳng song song là một phản ví dụ. Chúng phân biệt và không có điểm chung nhưng đồng phẳng, nên không chéo nhau.');
  q(8,12,'Cho hình chóp S.ABCD có đáy ABCD là hình thang, đáy lớn là AD. Gọi d là giao tuyến của hai mặt phẳng (SAD) và (SBC). Khẳng định nào sau đây đúng?',
    ['d qua S và song song với BC.','d qua S và song song với AB.','d qua S và song song với AC.','d qua S và song song với BD.'],'A',
    'Hai đáy AD và BC song song. Đường thẳng qua S song song với AD và BC cùng thuộc (SAD) và (SBC), nên đó là giao tuyến d.');
  q(8,3,'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành tâm O. Gọi M là trung điểm của cạnh SB; G là trọng tâm của △ ABC.',
    ['Giao tuyến của hai mặt phẳng (SAB) và (SCD) là đường thẳng đi qua S và song song với AB.','MO // (SCD).','Giao điểm của đường thẳng AM và mặt phẳng (SCD) là giao điểm của AM và CD.','MG // SC.'],'ĐĐSS',
    ['AB // CD và S là điểm chung của hai mặt phẳng.','Trong tam giác SBD, MO nối trung điểm SB và BD nên MO // SD. M không thuộc (SCD).','AM chỉ cắt đáy tại A, mà A không thuộc CD. AM gặp (SCD) trên đường thẳng qua S song song với AB.','G thuộc BO nên MG nằm trong (SBD). Đường thẳng SC cắt (SBD) tại S và không nằm trong đó, nên không thể song song với MG.'],{tf:true});
  window.DE = questions;
})();
