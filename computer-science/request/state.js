const steps = [
  {
    phase: "recap", label: "Cả lượt", nodes: 3, route: [0, 1, 2, 1, 0],
    title: "Theo dấu một lượt mở trang",
    detail: "Theo chấm màu từ trình duyệt tới máy chủ, qua kho dữ liệu rồi quay về. Chọn từng chặng bên dưới để xem kỹ hơn.",
  },
  {
    phase: "open", label: "Mở trang", nodes: 1, route: [],
    title: "Một lần bấm vào danh sách CLB",
    detail: "Em mở trang câu lạc bộ của trường. Trình duyệt cần lấy danh sách mới nhất để hiện lên màn hình.",
    hint: "Em đoán danh sách đang được lưu ở đâu?",
  },
  {
    phase: "send", label: "Gửi", nodes: 2, route: [0, 1],
    title: "Trình duyệt gửi yêu cầu",
    detail: "Trình duyệt chuyển yêu cầu GET /clb đến máy chủ của trường. Chấm màu cam đi theo chiều gửi.",
    hint: "Đường dẫn /clb cho máy chủ biết em muốn xem danh sách nào.",
  },
  {
    phase: "read", label: "Tìm", nodes: 3, route: [1, 2, 1],
    title: "Máy chủ tìm danh sách",
    detail: "Máy chủ hỏi kho dữ liệu. Kho trả về hai câu lạc bộ đang mở đăng ký, Cờ vua và Bơi lội.",
    hint: "Quan sát đường đi giữa máy chủ màu xanh và kho dữ liệu màu tím.",
  },
  {
    phase: "receive", label: "Nhận", nodes: 3, route: [1, 0],
    title: "Phản hồi về trình duyệt",
    detail: "Máy chủ gửi danh sách về thiết bị của em. Chấm xanh lá đi theo chiều ngược với yêu cầu ban đầu.",
    hint: "Thử đổi tốc độ mạng và so sánh thời gian nhận về.",
  },
  {
    phase: "render", label: "Hiện", nodes: 1, route: [],
    title: "Trình duyệt vẽ trang",
    detail: "Trình duyệt dùng dữ liệu vừa nhận để hiện tên Cờ vua và Bơi lội. Bây giờ em có thể chọn câu lạc bộ.",
    hint: "Máy chủ lấy dữ liệu. Trình duyệt sắp xếp dữ liệu thành trang em đọc.",
  },
];

export function createState(lesson, question) {
  return {
    steps: [{ ...steps[0], hint: question }, ...steps.slice(1)],
    index: 0,
    slow: lesson === 5,
    running: true,
    replay: 0,
  };
}

export function sceneFor(state) {
  const { index, slow, running, replay } = state;
  const step = state.steps[index];
  const returnMs = slow ? 1200 : 20;
  const sent = step.phase !== "open";
  const processed = sent && step.phase !== "send";
  const received = processed && step.phase !== "read";
  const times = [sent ? 20 : null, processed ? 35 : null, received ? returnMs : null];
  const total = sent ? times.reduce((sum, time) => sum + (time ?? 0), 0) : null;
  const address = !sent ? "clb.truong.test" : step.phase === "render" ? "2 câu lạc bộ" : "GET /clb";
  return {
    ...step, index, running, slow, returnMs, address,
    key: [index, slow, replay].join("/"),
    times: [...times, total],
  };
}
