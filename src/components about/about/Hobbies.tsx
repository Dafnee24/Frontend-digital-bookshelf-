import { colors } from "../../constants/colors";

const Hobbies = () => {
  const hobbies = [
    {
      id: 1,
      name: "Membaca",
      icon: "📚",
      description:
        "Suka membaca buku fiksi dan non-fiksi, terutama tentang pengembangan diri",
    },
    {
      id: 3,
      name: "Fotografi",
      icon: "📷",
      description: "Hobi mengambil foto dan berfoto",
    },
    {
      id: 4,
      name: "Traveling",
      icon: "✈️",
      description: "Jelajahi tempat baru",
    },
    {
      id: 5,
      name: "Memasak",
      icon: "👩‍🍳",
      description: "Masak Berbagai macam makanan",
    },
    {
      id: 6,
      name: "Musik",
      icon: "🎵",
      description:
        "Mendengarkan berbagai musik kecuali dangdut & rock, dan saya suka bermain Piano",
    },
    {
      id: 6,
      name: "Hiking",
      icon: "⛰️🏕️📸",
      description: "Suka menjelajahi dan menikmati keindahan alam",
    },
  ];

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
        Hobbies & Interests
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hobbies.map((hobby) => (
          <div
            key={hobby.id}
            className="p-6 rounded-xl text-center transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: colors.background,
              border: `2px solid ${colors.border}`,
            }}
          >
            <div className="text-4xl mb-4" style={{ color: colors.primary }}>
              {hobby.icon}
            </div>
            <h4
              className="text-lg font-bold mb-2"
              style={{ color: colors.textPrimary }}
            >
              {hobby.name}
            </h4>
            <p className="text-sm" style={{ color: colors.textSecondary }}>
              {hobby.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hobbies;
