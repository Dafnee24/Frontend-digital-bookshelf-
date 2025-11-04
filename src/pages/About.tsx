import PhotoSection from "../components about/about/PhotoSection";
import PersonalInfo from "../components about/about/PersonalInfo";
import Education from "../components about/about/Education";
import Experience from "../components about/about/Hobbies";
import { colors } from "../constants/colors";

const About = () => {
  return (
    <div
      className="min-h-screen py-8"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className="text-4xl font-bold mb-4"
            style={{ color: colors.textPrimary }}
          >
            About Me
          </h1>
          <div
            className="w-24 h-1 mx-auto"
            style={{ backgroundColor: colors.primary }}
          ></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Kolom Kiri - Foto dan Info Pribadi */}
          <div className="lg:col-span-4 space-y-6">
            <PhotoSection />
            <PersonalInfo />
          </div>

          {/* Kolom Kanan - Pendidikan dan Pengalaman */}
          <div className="lg:col-span-8 space-y-6">
            <Education />
            <Experience />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
