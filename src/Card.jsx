import profileImage from '/myprofileimg.png'

function Card() {
  return (
    <div className="card">
      <img
        className="card-img"
        src={profileImage}
        alt="profile image"
      />
      <h2 className="card-header">Code camp</h2>
      <p className="card-para">
        I am a frontend developer and I spend all day coding. <br />
        All right reserved &copy; Elowon {new Date().getFullYear()}
      </p>
    </div>
  );
}

export default Card;
