import { colors } from "../../constants/colors";

const PhotoSection = () => {
  return (
    <div
      className="p-8 rounded-2xl shadow-lg text-center"
      style={{ backgroundColor: colors.card }}
    >
      <img
        src="/assets/images/profile.jpeg"
        alt="Profile Photo"
        className="w-64 h-64 rounded-full mx-auto mb-6 object-cover"
        style={{ border: `4px solid ${colors.primary}` }}
      />
      <h3 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
        Pangaila, Julia dafnee
      </h3>
      <p className="text-lg mt-2" style={{ color: colors.textTertiary }}>
        NIM: 105012310065
      </p>
    </div>
  );
};

export default PhotoSection;
