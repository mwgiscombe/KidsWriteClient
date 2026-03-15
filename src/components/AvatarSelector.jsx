export default function AvatarSelector({ profileImg, setProfileImg }) {
  const modules = import.meta.glob('../assets/avatars/*.{png,jpg,jpeg,svg}', {
    eager: true
  });

  const avatars = Object.values(modules).map(m => m.default);

  return (
    <div className="avatar-grid">
      {avatars.map((src, i) => (
        <img
          key={i}
          src={src}
          width={100}
          alt={`avatar-${i}`}
          onClick={() => setProfileImg(src)}
          className={`avatar-img shadow ${
            profileImg === src ? "selected-avatar" : ""
          }`}
        />
      ))}
    </div>
  );
}
