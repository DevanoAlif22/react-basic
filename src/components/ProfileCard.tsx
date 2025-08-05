type ProfileCardProps = {
  id?: number;
  name?: string;
  age: number;
  location?: string;
};

const ProfileCard = (props: ProfileCardProps) => {
  // distructuring props
  const { name = "anonymous", age, location } = props;
  return (
    <div className="profile-card card">
      <h2>Profile Card</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>

      {/* ternary */}
      {location ? <p>Location: {location}</p> : ""}
      <button>Edit Profile</button>
    </div>
  );
};

export default ProfileCard;
