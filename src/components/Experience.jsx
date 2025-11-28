import SectionTitle from "../ui/SectionTitle";
import GlassBox from "../ui/GlassBox";
import "../experience.css";
import { FiBriefcase } from "react-icons/fi";

export default function Experience() {
  return (
    <section className="experience-section">

      <SectionTitle title="Experience" />

      <GlassBox>
        <div className="experience-list">

          {/* 1 */}
          <div className="experience-card bumble-hover">
            <FiBriefcase className="experience-icon" />
            <h3 className="experience-job">
              📘 Proyek Pemrograman Web — ReactJS (2025)
            </h3>
            <p className="experience-desc">
              Mengerjakan Single Page Application menggunakan ReactJS dengan konsep
              komponen, state, props, routing, dan integrasi API sederhana.
            </p>
          </div>

          {/* 2 */}
          <div className="experience-card bumble-hover">
            <FiBriefcase className="experience-icon" />
            <h3 className="experience-job">
              🗄️ Praktikum Basis Data — MySQL & PHP (2024–2025)
            </h3>
            <p className="experience-desc">
              Membangun sistem CRUD, memahami query dasar–lanjutan, relasi tabel,
              normalisasi, serta autentikasi login sederhana.
            </p>
          </div>

          {/* 3 */}
          <div className="experience-card bumble-hover">
            <FiBriefcase className="experience-icon" />
            <h3 className="experience-job">
              💻 Pemrograman Berorientasi Objek — Java (2024)
            </h3>
            <p className="experience-desc">
              Menerapkan konsep OOP seperti class, inheritance, polymorphism, dan
              encapsulation dalam project aplikasi Java sederhana.
            </p>
          </div>

          {/* 4 */}
          <div className="experience-card bumble-hover">
            <FiBriefcase className="experience-icon" />
            <h3 className="experience-job">
              📱 Mobile Programming — Flutter / Android (2024)
            </h3>
            <p className="experience-desc">
              Membangun aplikasi mobile sederhana seperti katalog produk dan to-do 
              list dengan layouting & state management dasar.
            </p>
          </div>

          {/* 5 */}
          <div className="experience-card bumble-hover">
            <FiBriefcase className="experience-icon" />
            <h3 className="experience-job">
              📊 Algoritma & Struktur Data — C++ (2023–2024)
            </h3>
            <p className="experience-desc">
              Mengimplementasikan array, linked list, stack, queue, tree, sorting, 
              dan searching melalui modul praktikum.
            </p>
          </div>

        </div>
      </GlassBox>

    </section>
  );
}
