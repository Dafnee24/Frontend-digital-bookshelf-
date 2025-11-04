import { colors } from "../../constants/colors";

const PersonalInfo = () => {
  return (
    <div
      className="p-8 rounded-2xl shadow-lg"
      style={{ backgroundColor: colors.card }}
    >
      <h3
        className="text-2xl font-bold mb-6 pb-2"
        style={{
          color: colors.primary,
          borderBottom: `2px solid ${colors.border}`,
        }}
      >
        Personal Information
      </h3>
      <div className="space-y-4">
        <div className="flex items-start">
          <div className="w-8 mt-1">
            <span style={{ color: colors.primary }}>📧</span>
          </div>
          <div>
            <p className="font-semibold" style={{ color: colors.textPrimary }}>
              Email
            </p>
            <p style={{ color: colors.textTertiary }}>
              S22310472@student.unklab.ac.id
            </p>
          </div>
        </div>

        <div className="flex items-start">
          <div className="w-8 mt-1">
            <span style={{ color: colors.primary }}>📱</span>
          </div>
          <div>
            <p className="font-semibold" style={{ color: colors.textPrimary }}>
              Phone
            </p>
            <p style={{ color: colors.textTertiary }}>+62 882-1363-7928</p>
          </div>
        </div>

        <div className="flex items-start">
          <div className="w-8 mt-1">
            <span style={{ color: colors.primary }}>📍</span>
          </div>
          <div>
            <p className="font-semibold" style={{ color: colors.textPrimary }}>
              Location
            </p>
            <p style={{ color: colors.textTertiary }}>
              Airmadidi, Sulawesi Utara Indonesia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;
