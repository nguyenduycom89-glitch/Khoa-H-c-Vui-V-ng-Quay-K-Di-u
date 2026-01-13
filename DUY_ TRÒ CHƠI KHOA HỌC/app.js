// app.js - PHIÊN BẢN HOÀN CHỈNH VỚI CÁC SỬA LỖI ÂM THANH
const { useState, useEffect, useRef } = React;
const { createRoot } = ReactDOM;

// --- DEFAULT QUESTIONS (nhúng trực tiếp để tránh lỗi import) ---
const DEFAULT_QUESTIONS = [
  { id: 1, label: "1", color: "#FF5252", text: "Câu 1", question: "Hình 1 trong sách có phải là cây xanh không? Vì sao?", answer: "Không, vì đó là nấm. Nấm không có lá, thân, rễ như cây xanh và không tự tổng hợp chất hữu cơ." },
  { id: 2, label: "2", color: "#448AFF", text: "Câu 2", question: "Nấm tai mèo (mộc nhĩ) có hình dạng như thế nào?", answer: "Hình tai, màu nâu đen, mỏng, mềm, thường mọc trên gỗ mục." },
  { id: 3, label: "3", color: "#FBC02D", text: "Câu 3", question: "Nấm rơm có màu sắc và kích thước ra sao?", answer: "Màu trắng hoặc hơi ngà, kích thước nhỏ, thường mọc thành cụm." },
  { id: 4, label: "4", color: "#FF9800", text: "Câu 4", question: "Nấm kim châm có đặc điểm gì nổi bật?", answer: "Thân dài, mảnh, mũ nhỏ, màu trắng, thường được trồng trong túi nilon." },
  { id: 5, label: "5", color: "#E040FB", text: "Câu 5", question: "Nấm linh chi đỏ có hình dạng và màu sắc như thế nào?", answer: "Hình quạt hoặc hình nấm, mặt trên màu đỏ nâu bóng, mặt dưới màu trắng." },
  { id: 6, label: "6", color: "#FF5252", text: "Câu 6", question: "Nấm mốc nhìn bằng mắt thường có hình dạng gì?", answer: "Hình sợi, mỏng, phủ trên bề mặt thực phẩm hoặc vật dụng ẩm ướt." },
  { id: 7, label: "7", color: "#18FFFF", text: "Câu 7", question: "Khi nhìn nấm mốc qua kính hiển vi, ta thấy gì?", answer: "Những sợi nấm mảnh, phân nhánh và các bào tử nhỏ li ti." },
  { id: 8, label: "8", color: "#FBC02D", text: "Câu 8", question: "Nấm men nhìn qua kính hiển vi có hình dạng như thế nào?", answer: "Hình bầu dục hoặc hình cầu, nhỏ li ti, thường sống đơn lẻ hoặc thành nhóm." },
  { id: 9, label: "9", color: "#FF9800", text: "Câu 9", question: "Nấm có những hình dạng nào phổ biến?", answer: "Hình mũ, hình chóp nón, hình cầu, hình sợi..." },
  { id: 10, label: "10", color: "#E040FB", text: "Câu 10", question: "Màu sắc của nấm thường gặp là gì?", answer: "Nâu, vàng, trắng, đỏ, đen..." },
  { id: 11, label: "11", color: "#FF5252", text: "Câu 11", question: "Nấm lớn thường có cấu tạo gồm những bộ phận nào?", answer: "Mũ nấm, thân nấm, chân nấm." },
  { id: 12, label: "12", color: "#448AFF", text: "Câu 12", question: "Bộ phận nào của nấm giúp nó bám vào nơi sống?", answer: "Chân nấm (hoặc sợi nấm)." },
  { id: 13, label: "13", color: "#FBC02D", text: "Câu 13", question: "Bộ phận nào của nấm chứa các bào tử để sinh sản?", answer: "Mũ nấm (ở mặt dưới mũ nấm)." },
  { id: 14, label: "14", color: "#FF9800", text: "Câu 14", question: "Nấm thường sống ở đâu?", answer: "Ở nơi ẩm ướt, giàu dinh dưỡng như đất ẩm, rơm rạ, xác thực vật, gỗ mục..." },
  { id: 15, label: "15", color: "#E040FB", text: "Câu 15", question: "Tại sao sau mưa, trong vườn thường mọc nhiều nấm?", answer: "Vì mưa làm ẩm đất và cung cấp độ ẩm cần thiết cho nấm phát triển." },
  { id: 16, label: "16", color: "#FF5252", text: "Câu 16", question: "Nấm mốc thường mọc trên thực phẩm nào?", answer: "Trên bánh mì, hoa quả, sữa, thịt, gạo... khi để lâu trong môi trường ẩm." },
  { id: 17, label: "17", color: "#18FFFF", text: "Câu 17", question: "Nấm men được dùng để làm gì?", answer: "Làm bánh mì, làm rượu, bia, sữa chua..." },
  { id: 18, label: "18", color: "#FBC02D", text: "Câu 18", question: "Nấm ăn được thường có đặc điểm gì?", answer: "Mùi thơm, không có màu lạ, không có đốm độc, thường mọc ở nơi sạch sẽ." },
  { id: 19, label: "19", color: "#FF9800", text: "Câu 19", question: "Nấm độc thường có đặc điểm nhận biết ban đầu là gì?", answer: "Màu sắc sặc sỡ, mùi hắc, có đốm lạ, mọc ở nơi bẩn thỉu." },
  { id: 20, label: "20", color: "#E040FB", text: "Câu 20", question: "Nấm có vai trò gì đối với môi trường?", answer: "Phân hủy xác sinh vật, làm sạch môi trường, cung cấp chất dinh dưỡng cho đất." }
];

// --- Các hàm hỗ trợ (Local Storage, Âm thanh, Giọng nói) ---
const STORAGE_KEY = 'science_game_v1';
const loadData = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultValue;
    const parsed = JSON.parse(stored);
    return parsed[key] !== undefined ? parsed[key] : defaultValue;
  } catch (e) {
    return defaultValue;
  }
};
const saveData = (key, value) => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : {};
    parsed[key] = value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch (e) {}
};

// Khởi tạo các đối tượng Audio
const spinAudio = new Audio('./spin.mp3');
const correctAudio = new Audio('./correct.mp3');
const backgroundMusic = new Audio('./bg_music.mp3'); // ĐÃ ĐỔI TÊN TỪ TÊN DÀI SANG bg_music.mp3
backgroundMusic.loop = true; 

// Thêm sự kiện để kiểm tra việc tải tệp (bạn có thể xem trong Console nếu cần debug)
backgroundMusic.addEventListener('error', (e) => {
    console.error("Lỗi khi tải nhạc nền. Kiểm tra đường dẫn và tên tệp 'bg_music.mp3'.", e);
});


const playBackgroundMusic = (volume = 0.3) => {
    backgroundMusic.volume = volume;
    // Cố gắng phát nhạc nền. Sẽ thành công sau tương tác người dùng
    backgroundMusic.play().catch(e => {
        // Lỗi thường gặp là NotAllowedError do Autoplay Policy
    });
};

const stopBackgroundMusic = () => {
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
};

// --- Đơn giản hóa: Chỉ giữ Game Vòng Quay (Wheel) để test nhanh ---
const WheelGame = ({ questions, muted }) => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const backgroundPlayedRef = useRef(false); // Ref để theo dõi trạng thái nhạc nền đã được kích hoạt

  // Điều chỉnh âm lượng nhạc nền khi quay và dừng
  useEffect(() => {
    if (isSpinning) {
      backgroundMusic.volume = 0.1; // Giảm volume nhạc nền khi quay
      spinAudio.currentTime = 0; 
      spinAudio.play().catch(e => console.log("Lỗi phát spin audio:", e));
    } else if (!isSpinning && result) {
      backgroundMusic.volume = 0.3; // Khôi phục volume nhạc nền
    } else if (!isSpinning && !result) {
      backgroundMusic.volume = 0.3; // Khôi phục volume nhạc nền
    }
  }, [isSpinning, result]);

  const handleSpin = () => {
    if (isSpinning) return;
    
    // ⭐ KÍCH HOẠT NHẠC NỀN BẰNG TƯƠNG TÁC NGƯỜI DÙNG LẦN ĐẦU ⭐
    if (!backgroundPlayedRef.current) {
        playBackgroundMusic();
        backgroundPlayedRef.current = true;
    }
    
    setShowAnswer(false); 
    setResult(null); 
    setIsSpinning(true);
    
    // Logic quay
    const spins = 5;
    const extra = Math.floor(Math.random() * 360);
    const newRotation = rotation + spins * 360 + extra;
    setRotation(newRotation);
    
    // Kết thúc quay sau 5 giây
    setTimeout(() => {
      setIsSpinning(false);
      spinAudio.pause();
      spinAudio.currentTime = 0;

      const normalized = newRotation % 360;
      const sliceDeg = 360 / questions.length;
      const effectiveAngle = (270 - normalized + 360) % 360; 
      const index = Math.floor(effectiveAngle / sliceDeg);
      const finalResult = questions[index];
      setResult(finalResult);
      
      // Đọc câu hỏi
      if (!muted && window.speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(`Câu hỏi số ${finalResult.label}: ${finalResult.question}`);
        utterance.lang = 'vi-VN';
        window.speechSynthesis.speak(utterance);
      }
    }, 5000);
  };
  
  const handleShowAnswer = () => {
      setShowAnswer(true);
      correctAudio.currentTime = 0; 
      correctAudio.play().catch(e => console.log("Lỗi phát correct audio:", e));
      if (!muted && window.speechSynthesis) {
        window.speechSynthesis.cancel(); 
        const utterance = new SpeechSynthesisUtterance(`Đáp án: ${result.answer}`);
        utterance.lang = 'vi-VN';
        window.speechSynthesis.speak(utterance);
      }
  };
  
  const handleHideAnswer = () => {
      setShowAnswer(false);
      window.speechSynthesis.cancel();
  };

  const radius = 50;
  const center = 50;
  const total = questions.length;
  const sliceDeg = 360 / total;
  const getCoords = (percent) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return React.createElement('div', { style: { textAlign: 'center', padding: '20px' } },
    React.createElement('h2', null, '🎡 Vòng Quay Kì Diệu'),
    React.createElement('div', {
      style: {
        position: 'relative', width: '300px', height: '300px', margin: '20px auto',
        borderRadius: '50%', overflow: 'hidden', border: '4px solid white',
        boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
      }
    },
      React.createElement('div', {
        style: {
          width: '100%', height: '100%',
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? 'transform 5s cubic-bezier(0.1,0.7,0.1,1)' : 'none'
        }
      },
        React.createElement('svg', { viewBox: "0 0 100 100", style: { width: '100%', height: '100%', transform: 'rotate(-90deg)' } },
          questions.map((seg, i) => {
            const start = i * sliceDeg;
            const end = start + sliceDeg;
            const [sx, sy] = getCoords(start / 360);
            const [ex, ey] = getCoords(end / 360);
            const large = sliceDeg > 180 ? 1 : 0;
            const path = `M ${center} ${center} L ${center + radius * sx} ${center + radius * sy} A ${radius} ${radius} 0 ${large} 1 ${center + radius * ex} ${center + radius * ey} Z`;
            return React.createElement('g', { key: seg.id },
              React.createElement('path', { d: path, fill: seg.color, stroke: '#fff', strokeWidth: '0.8' }),
              React.createElement('text', {
                x: '50', y: '50', fill: 'white', fontSize: '3',
                transform: `rotate(${start + sliceDeg/2}, 50, 50) translate(45, 0)`,
                style: { textAnchor: 'end', fontWeight: 'bold', textShadow: '1px 1px 1px black' }
              }, seg.label)
            );
          })
        )
      ),
      React.createElement('div', {
        style: {
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: '40px', height: '40px', background: '#FFD700', borderRadius: '50%',
          border: '3px solid white', zIndex: 10
        }
      }),
      // Kim chỉ thị
      React.createElement('div', {
          style: {
              position: 'absolute', top: '-10px', left: '50%', 
              transform: 'translateX(-50%)',
              width: 0, height: 0, 
              borderLeft: '10px solid transparent', 
              borderRight: '10px solid transparent',
              borderTop: '20px solid #FF5722', 
              zIndex: 10
          }
      })
    ),
    React.createElement('button', {
      onClick: handleSpin,
      disabled: isSpinning,
      style: {
        padding: '12px 30px', background: isSpinning ? '#ccc' : '#FF5722',
        color: 'white', border: 'none', borderRadius: '20px', fontSize: '18px',
        cursor: isSpinning ? 'not-allowed' : 'pointer',
        margin: '5px'
      }
    }, isSpinning ? 'Đang quay...' : 'QUAY'),
    result && (
        React.createElement('div', { style: { marginTop: '20px', padding: '15px', background: '#e8f5e9', borderRadius: '10px' } },
          React.createElement('h3', null, `🎯 Câu hỏi số ${result.label}`),
          React.createElement('p', { style: { fontSize: '1.2em' } }, result.question),
          !showAnswer && (
              React.createElement('button', {
                onClick: handleShowAnswer,
                style: {
                  padding: '10px 20px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px',
                  fontSize: '16px', marginTop: '10px', cursor: 'pointer'
                }
              }, 'Hiện đáp án')
          ),
          showAnswer && (
              React.createElement('div', null,
                React.createElement('p', { style: { fontWeight: 'bold', color: '#e91e63', fontSize: '1.2em', border: '2px dashed #e91e63', padding: '10px', marginTop: '10px' } }, `✅ Đáp án: ${result.answer}`),
                React.createElement('button', {
                    onClick: handleHideAnswer,
                    style: {
                      padding: '8px 16px', background: '#F44336', color: 'white', border: 'none', borderRadius: '5px',
                      fontSize: '14px', marginTop: '10px', cursor: 'pointer'
                    }
                }, 'Ẩn đáp án')
              )
          )
        )
    )
  );
};

// --- App chính ---
const App = () => {
  const [muted, setMuted] = useState(() => loadData('muted', false));
  
  // Cleanup khi component unmount
  useEffect(() => {
    return () => {
        stopBackgroundMusic();
        window.speechSynthesis.cancel(); // Dừng đọc giọng nói
    };
  }, []);

  return React.createElement('div', null,
    React.createElement('h1', { style: { textAlign: 'center', color: '#d32f2f', margin: '10px 0' } }, ' Khoa Học Vui – Vòng Quay Kì Diệu'),
    React.createElement(WheelGame, { questions: DEFAULT_QUESTIONS, muted: muted }),
    React.createElement('div', { style: { textAlign: 'center', marginTop: '20px' } },
      React.createElement('button', {
        onClick: () => { setMuted(!muted); saveData('muted', !muted); window.speechSynthesis.cancel(); },
        style: { padding: '8px 16px', background: muted ? '#f44336' : '#4caf50', color: 'white', border: 'none', borderRadius: '5px', margin: '5px' }
      }, muted ? '🎤 Bật giọng nói' : '🔇 Tắt giọng nói')
    ),
    React.createElement('div', { style: { textAlign: 'center', fontSize: '12px', marginTop: '30px', color: '#666' } },
      '❤️ Phát triển bởi Thầy Nguyễn Đức Duy - Trường TH Nguyễn Bỉnh Khiêm, Đồng Tháp ❤️'
    )
  );
};

// --- Khởi chạy ứng dụng ---
const root = createRoot(document.getElementById('root'));
root.render(React.createElement(App));