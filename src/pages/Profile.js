import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem('profileImage') || null
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    weight: '',
    reminder: ''
  });

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem('userSettings'));
    if (savedSettings) {
      setFormData(savedSettings);
      setIsSaved(true); // Load into display mode if saved
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
      localStorage.setItem('profileImage', imageUrl);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('userSettings', JSON.stringify(formData));
    alert('Profile saved successfully!');
    setIsSaved(true);
  };

  const handleEdit = () => {
    setIsSaved(false);
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-header">
        <h1>Hello {formData.name || 'User'}</h1>
        <p>This is your profile page. Set your details and reminders below.</p>
        <button className="settings-btn" onClick={() => navigate('/settings')}>
          Settings
        </button>
      </div>

      <div className="profile-card">
        <h2>My Account</h2>
        <div className="profile-details">
          <div className="left-section image-upload-group">
            <div className="image-upload">
              <img
                src={profileImage || process.env.PUBLIC_URL + '/default-profile.png'}
                alt="Profile"
                className="profile-pic"
              />
              {!isSaved && (
                <>
                  <input
                    type="file"
                    id="upload"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                  />
                  <label htmlFor="upload" className="upload-btn">Upload</label>
                </>
              )}
            </div>
          </div>

          <div className="right-section">
            {isSaved ? (
              <div className="saved-info">
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
                <p><strong>Age:</strong> {formData.age}</p>
                <p><strong>Weight:</strong> {formData.weight} kg</p>
                {formData.reminder && (
                  <p><strong>Reminder:</strong> {new Date(formData.reminder).toLocaleString()}</p>
                )}
                <button className="submit-btn" onClick={handleEdit}>Edit Profile</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Weight (kg)</label>
                    <input
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Set Reminder</label>
                    <input
                      type="datetime-local"
                      name="reminder"
                      value={formData.reminder}
                      onChange={handleChange}
                    />
                    {formData.reminder && (
                      <p className="reminder-text">
                        Reminder set for: {new Date(formData.reminder).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>

                <button type="submit" className="submit-btn">Save Profile</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;