"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.body.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    setDark(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <>
      {/* TOGGLE DARK MODE */}
      <button className="toggle" onClick={toggleTheme}>
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

      <div className="wrapper">
        {/* HERO */}
        <div className="hero">
          <img src="/avatar.jpg" alt="Avatar" className="avatar" />

          <h1>Nguyễn Kim Hà Ngân</h1>
          <p>Sinh viên Công nghệ Vật lý Điện tử & Tin học</p>

          <p>
            📧 nganngowr@gmail.com ·{" "}
            <a
              href="https://github.com/nganngowr-netizen"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </p>
        </div>

        {/* ABOUT */}
        <div className="card">
          <h2>👋 Giới thiệu</h2>
          <p>
            Tôi là sinh viên yêu thích công nghệ, có định hướng phát triển trong
            lĩnh vực lập trình web và phần mềm. Tôi quan tâm đến việc xây dựng
            các sản phẩm có giao diện thân thiện, dễ sử dụng và có khả năng mở
            rộng trong tương lai.
          </p>
          <p>
            Hiện tại, tôi đang học và thực hành với React và Next.js để xây dựng
            các website hiện đại, phục vụ cho mục đích học tập và phát triển
            portfolio cá nhân.
          </p>
        </div>

        {/* ACADEMIC */}
        <div className="card">
          <h2>📚 Học vấn & Học thuật</h2>
          <p>
            <strong>Đại học Khoa học Tự nhiên – ĐHQG TP.HCM</strong>
          </p>
          <p>Ngành: Công nghệ Vật lý Điện tử và Tin học (2022 – nay)</p>
          <p>
            Được đào tạo nền tảng về lập trình, điện tử cơ bản, vi điều khiển,
            xử lý dữ liệu và làm việc nhóm trong môi trường học thuật.
          </p>
        </div>

        {/* SKILLS */}
        <div className="card">
          <h2>🛠 Kỹ năng</h2>
          <div className="badges">
            <span className="badge">HTML5</span>
            <span className="badge">CSS3</span>
            <span className="badge">JavaScript</span>
            <span className="badge">React</span>
            <span className="badge">Next.js</span>
            <span className="badge">Git & GitHub</span>
            <span className="badge">C / C++</span>
            <span className="badge">Python</span>
          </div>
        </div>

        {/* EXPERIENCE */}
        <div className="card">
          <h2>🧩 Kinh nghiệm & Hoạt động</h2>
          <ul>
            <li>
              Tham gia các bài tập lớn và đồ án môn học liên quan đến lập trình
              và xử lý dữ liệu.
            </li>
            <li>
              Làm việc nhóm, phân chia nhiệm vụ và thuyết trình kết quả học tập.
            </li>
            <li>
              Tự học và thực hành xây dựng website cá nhân bằng HTML/CSS, React
              và Next.js.
            </li>
          </ul>
        </div>

        {/* PROJECTS */}
        <div className="card">
          <h2>💻 Dự án</h2>

          <h3>Website cá nhân (Next.js)</h3>
          <p>
            Xây dựng website cá nhân sử dụng Next.js App Router, có bố cục rõ
            ràng, hỗ trợ dark mode và được deploy online để làm portfolio.
          </p>

          <h3>Dự án học tập</h3>
          <ul>
            <li>Bài tập lập trình C/C++ và Python</li>
            <li>Thực hành vi điều khiển AVR</li>
            <li>Bài tập web HTML/CSS cơ bản</li>
          </ul>
        </div>

        {/* GOAL */}
        <div className="card">
          <h2>🚀 Mục tiêu nghề nghiệp</h2>
          <p>
            Hoàn thiện kỹ năng lập trình web, xây dựng portfolio cá nhân hoàn
            chỉnh và tìm kiếm cơ hội thực tập trong lĩnh vực công nghệ phần mềm.
          </p>
        </div>

        {/* HOBBY */}
        <div className="card">
          <h2>🎵 Sở thích</h2>
          <ul>
            <li>Học và khám phá công nghệ mới</li>
            <li>Lập trình và làm dự án cá nhân</li>
            <li>Hoạt động nghệ thuật, nghe nhạc</li>
          </ul>
        </div>

        {/* FOOTER */}
        <div
          style={{ textAlign: "center", marginTop: "40px", color: "#64748b" }}
        >
          © 2026 – Portfolio cá nhân xây dựng bằng Next.js
        </div>
      </div>
    </>
  );
}
