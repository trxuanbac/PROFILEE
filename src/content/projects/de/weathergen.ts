import weathergenApp from "../../../assets/images/projects/weathergen/app-vi.jpg";
import weathergenArchitecture from "../../../assets/images/projects/weathergen/architecture.jpg";
import nightE from "../../../assets/images/projects/weathergen/day-to-night-e.jpg";
import nightSource from "../../../assets/images/projects/weathergen/day-to-night-source.jpg";
import fogE from "../../../assets/images/projects/weathergen/fog-e.jpg";
import weathergenLanding from "../../../assets/images/projects/weathergen/landing-vi.jpg";
import rainE from "../../../assets/images/projects/weathergen/rain-e.jpg";
import rainSource from "../../../assets/images/projects/weathergen/rain-source.jpg";
import snowE from "../../../assets/images/projects/weathergen/snow-e.jpg";

import type { ProjectContent } from "../../types";

export default {
  title: "WeatherGen",
  theme: "light",
  tags: ["python", "pytorch", "react"],
  live: "https://weathergen.vercel.app/",
  source: "https://github.com/trxuanbac/weather-diffusion",
  description:
    "Hệ thống đổi thời tiết có điều khiển cho ảnh lái xe đã gán nhãn (BDD100K). Ảnh ban ngày trời quang được chuyển thành mưa, sương mù, tuyết, chạng vạng hoặc ban đêm mà các bounding box vẫn đúng, nên dùng lại được bộ nhãn gốc mà không phải sửa.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: weathergenLanding,
        alt: "Trang giới thiệu WeatherGen",
        caption: "Ứng dụng web WeatherGen: từ trời quang sang mọi thời tiết, các box nhãn giữ nguyên chỗ cũ.",
      },
    },
    {
      type: "gallery",
      props: {
        eyebrow: "Kết quả",
        title: "Cùng cảnh, thời tiết mới, nhãn giữ nguyên",
        description:
          "Mỗi ảnh sinh ra được kiểm tra với box gốc của BDD100K. Các khung trong ảnh dưới đây là nhãn gốc vẽ lên ảnh đã đổi thời tiết.",
        items: [
          {
            src: rainSource,
            alt: "Ảnh BDD100K gốc ban ngày trời quang",
            caption: "Ảnh gốc: ảnh BDD100K ban ngày cùng bộ nhãn gốc.",
          },
          {
            src: rainE,
            alt: "Ảnh mưa lớn sinh ra với box gốc",
            caption: "Mưa lớn: mặt đường ướt, vệt mưa; mọi xe và biển báo vẫn nằm trong box.",
          },
          {
            src: snowE,
            alt: "Ảnh tuyết sinh ra với box gốc",
            caption: "Tuyết: lớp tuyết và bông tuyết thêm bằng mô hình vật lý, vật thể không bị dịch chuyển.",
          },
          {
            src: fogE,
            alt: "Ảnh sương mù sinh ra với box gốc",
            caption: "Sương mù: sương Koschmieder theo độ sâu, vật ở xa mờ dần tự nhiên.",
          },
          {
            src: nightSource,
            alt: "Ảnh ban ngày trước khi chuyển sang đêm",
            caption: "Ảnh gốc cho chiều ngày sang đêm.",
          },
          {
            src: nightE,
            alt: "Ảnh ban đêm sinh ra với box gốc",
            caption: "Ban đêm: cùng con đường được chiếu sáng lại thành cảnh đêm, nhãn không đổi.",
          },
        ],
      },
    },
    {
      type: "gallery",
      props: {
        eyebrow: "Hệ thống",
        title: "Pipeline, ứng dụng và kiểm tra",
        description:
          "Diffusion chạy trên GPU T4 của Modal sau một API job FastAPI; ứng dụng React hiển thị từng bước và gửi kết quả vào hàng chờ để người duyệt.",
        items: [
          {
            src: weathergenArchitecture,
            alt: "Sơ đồ kiến trúc hệ thống WeatherGen",
            caption:
              "Kiến trúc: ứng dụng React trên Vercel, FastAPI + pipeline diffusion trên Modal, kiểm tra nhãn và thời tiết bằng YOLO/OpenCLIP.",
          },
          {
            src: weathergenApp,
            alt: "Màn hình tạo ảnh của WeatherGen",
            caption:
              "Studio: chọn thời tiết và thời điểm, thanh tinh chỉnh, seed, xem trước/sau, chế độ batch và hàng chờ duyệt.",
          },
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Tổng quan",
        text: "Mô hình nhận diện vật thể cho xe tự lái có rất ít ảnh mưa, sương mù, tuyết và ban đêm, còn gán nhãn ảnh mới bằng tay thì tốn công. WeatherGen lấy ảnh ban ngày đã có nhãn, chỉ đổi ánh sáng và thời tiết, không đổi hình học, rồi đo lại để chắc nhãn vẫn đúng. Bốn hướng (A-D) được so sánh trên Kaggle T4; hướng D được chọn và mở rộng thêm bước phục hồi chi tiết thành bản E.",
      },
    },
    {
      type: "list",
      props: {
        title: "Điểm nổi bật",
        size: "lg",
        items: [
          "Phần tôi phụ trách: pipeline sinh ảnh (bản E: phục hồi đường nét, biển báo và đèn của ảnh gốc trong box nhãn), notebook benchmark D/E trên Kaggle T4, và các thử nghiệm đêm sang ngày (biến thể F/G, khử lóa đèn đêm, chấm điểm CLIP-KID).",
          "Giữ đúng vị trí 90,4% vật thể (+11,7 điểm so với D) và 79,4% vật thể nhỏ ở xa (+28,9 điểm), đo trên 50 ảnh BDD100K với 12 điều kiện thời tiết và ánh sáng, chấm bằng YOLO11m độc lập.",
          "Số ảnh bị loại giảm từ 16/50 xuống 5/50; khoảng 83 ảnh có nhãn dùng được mỗi giờ trên một GPU T4 (đo trên bản D).",
          "Mỗi kết quả kèm metadata về những gì đã chạy (prompt, strength, box được ghim, model) để tái lập được.",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Công nghệ",
        size: "lg",
        items: [
          "Sinh ảnh: PyTorch, Diffusers, Stable Diffusion 1.5 (Realistic Vision 5.1) với ControlNet Canny, Depth và Tile, ghim box trong lúc khử nhiễu.",
          "Hiểu cảnh: Depth Anything V2 cho độ sâu và khoảng cách sương, SegFormer tách bầu trời, mặt đường, đèn và tuyết phủ.",
          "Vật lý: sương Koschmieder, vệt mưa, mặt đường ướt và bông tuyết thêm sau diffusion để vật thể không thể dịch chuyển.",
          "Kiểm tra: YOLO11 + ghép cặp Hungarian (box giữ / mất / mới), OpenCLIP kiểm tra thời tiết, SSIM đường biên, luật pass / review / reject.",
          "Backend và vận hành: API job FastAPI trên Modal (GPU T4), CI/CD bằng GitHub Actions, notebook Kaggle cho benchmark.",
          "Frontend: React 19, TypeScript, Vite, giao diện Anh/Việt, deploy trên Vercel.",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Tính năng",
        size: "lg",
        items: [
          "Một ảnh: chọn thời tiết và thời điểm, tinh chỉnh mây, mưa, sương, độ ướt, tuyết; xem từng bước (độ sâu, đường biên, prompt, bản xem trước diffusion).",
          "Dán hoặc nhập nhãn BDD100K; nhãn được vẽ lên ảnh trước và kiểm tra trên ảnh kết quả.",
          "Batch: tối đa 200 ảnh x thời tiết x thời điểm, đếm pass / review / reject trực tiếp, xuất ZIP kèm results.csv.",
          "Hàng chờ duyệt: giữ, sửa nhãn, sinh lại hoặc bỏ từng ảnh; quyết định xuất ra decisions.csv.",
          "Trang báo cáo kỹ thuật với benchmark, kết quả theo từng điều kiện và giới hạn.",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Kết quả",
        text: "Các điều kiện từ ảnh ngày quang sang thời tiết xấu giữ được 82-100% vật thể. Chiều đêm sang ngày khó nhất (khoảng 70%) và vẫn đang nghiên cứu; đây là trọng tâm các thử nghiệm F/G của tôi.",
      },
    },
  ],
} as const satisfies ProjectContent;
