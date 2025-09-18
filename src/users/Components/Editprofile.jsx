import React from "react";

function EditProfile() {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>✦ Edit User Profile</h3>

      {/* Profile Image with edit button */}
      <div style={styles.imageContainer}>
        <div style={styles.profileCircle}>
          <span style={styles.profileText}>Profile</span>
        </div>
        <div style={styles.editIcon}>✎</div>
      </div>

      {/* Input Fields */}
      <input type="text" placeholder="Full name" style={styles.input} />
      <input type="password" placeholder="New password" style={styles.input} />
      <input type="password" placeholder="Confirm password" style={styles.input} />
      <textarea placeholder="User role" style={styles.textarea}></textarea>

      {/* Buttons */}
      <div style={styles.buttonContainer}>
        <button style={styles.resetBtn}>Reset</button>
        <button style={styles.updateBtn}>Update</button>
      </div>
    </div>
  );
}

// Inline CSS styles
const styles = {
  container: {
    width: "320px",
    margin: "30px auto",
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    marginBottom: "20px",
    fontSize: "18px",
    color: "#333",
  },
  imageContainer: {
    position: "relative",
    marginBottom: "20px",
  },
  profileCircle: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    border: "2px solid #333",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    color: "#333",
  },
  profileText: {
    textAlign: "center",
  },
  editIcon: {
    position: "absolute",
    bottom: "5px",
    right: "10px",
    backgroundColor: "#fbbc04",
    borderRadius: "50%",
    padding: "5px 8px",
    cursor: "pointer",
    fontSize: "12px",
    color: "#fff",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    resize: "none",
    height: "60px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    marginTop: "15px",
  },
  resetBtn: {
    flex: 1,
    marginRight: "10px",
    padding: "10px",
    backgroundColor: "#d9534f",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  updateBtn: {
    flex: 1,
    marginLeft: "10px",
    padding: "10px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default EditProfile;
