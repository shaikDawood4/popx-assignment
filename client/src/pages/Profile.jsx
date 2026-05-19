function Profile() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="mobile-container">

      <h2>Account Settings</h2>

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "20px",
          alignItems: "center"
        }}
      >

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%"
          }}
        />

        <div>
          <h3>{user?.fullName}</h3>
          <p>{user?.email}</p>
        </div>

      </div>

      <p style={{ marginTop: "20px" }}>
        Phone: {user?.phone}
      </p>

      <p>
        Company: {user?.company}
      </p>

    </div>
  );
}

export default Profile;