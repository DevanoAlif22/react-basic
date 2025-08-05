type ProductCardProps = {
  id?: number;
  name?: string;
  price: number;
  category?: string;
};

const ProfileCard = (props: ProductCardProps) => {
  // distructuring props
  const { name = "anonymous", price, category } = props;
  return (
    <div className="profile-card card">
      <h2>Product Card</h2>
      <p>Name: {name}</p>
      <p>Price: {price}</p>
      {/* ternary */}
      {category ? <p>Category: {category}</p> : ""}
      <button>Add to Cart</button>
    </div>
  );
};

export default ProfileCard;
