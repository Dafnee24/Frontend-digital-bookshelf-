import { colors } from "../../constants/colors";

const Education = () => {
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
        Education
      </h3>
      <div className="space-y-6">
        <div
          className="pl-6 py-2"
          style={{ borderLeft: `4px solid ${colors.primary}` }}
        >
          <h4
            className="text-xl font-bold"
            style={{ color: colors.textPrimary }}
          >
            Universitas Klabat
          </h4>
          <p
            className="font-semibold text-lg"
            style={{ color: colors.primary }}
          >
            Computer Science
          </p>
          <p className="text-sm mb-2" style={{ color: colors.textTertiary }}>
            Sistem Informasi
          </p>
        </div>

        <div
          className="pl-6 py-2"
          style={{ borderLeft: `4px solid ${colors.success}` }}
        >
          <p
            className="font-semibold text-lg"
            style={{ color: colors.success }}
          >
            SMAN1 Poigar
          </p>
          <p className="text-sm" style={{ color: colors.textTertiary }}>
            2020-2023
          </p>
        </div>
      </div>
    </div>
  );
};

export default Education;
