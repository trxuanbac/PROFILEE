import backendWorkspace from "../../../assets/images/profile/backend-workspace.png";
import studentEda from "../../../assets/images/profile/01_eda.png";
import webbanhangHome from "../../../assets/images/projects/source-profile/webbanhang-home.jpg";
import weathergenLanding from "../../../assets/images/projects/weathergen/landing-vi.jpg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "WeatherGen",
    slug: "weathergen",
    thumbnail: weathergenLanding,
    description: "Đổi thời tiết cho ảnh lái xe đã gán nhãn",
    role: "Pipeline AI + benchmark",
    stack: ["Python", "Stable Diffusion", "React"],
    outcome: "Giữ 90,4% vật thể, dùng lại được nhãn",
  },
  {
    title: "Student Performance",
    slug: "student-performance",
    thumbnail: studentEda,
    description: "Khai phá dữ liệu và Machine Learning",
    role: "Data Analysis",
    stack: ["Python", "Pandas", "ML"],
    outcome: "Làm sạch dữ liệu, mô hình hóa và đánh giá",
  },
  {
    title: "WebBanHangOnline",
    slug: "webbanhangonline",
    thumbnail: webbanhangHome,
    description: "Website bán hàng ASP.NET Core",
    role: "Backend .NET",
    stack: ["ASP.NET Core", "SQL Server", "Docker"],
    outcome: "Luồng mua hàng, admin, checkout và tài liệu",
  },
  {
    title: "Scant Reports",
    slug: "scant-reports",
    thumbnail: backendWorkspace,
    description: "Upload dữ liệu và xuất báo cáo",
    role: "Backend + Reports",
    stack: ["Python", "Flask", "CSV"],
    outcome: "Upload, xử lý, phân quyền và xuất báo cáo",
  },
] as const satisfies ProjectPreview[];
