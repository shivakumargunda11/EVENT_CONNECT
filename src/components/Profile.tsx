import { useState } from 'react'

export function Profile() {
  const [profile, setProfile] = useState({
    name: 'Sriram Gandra',
    email: 'sriramgandra@gmail.com',
    phone: '+919876543210',
    address: 'Hyderabad',
    dateOfBirth: '1990-01-15',
    gender: 'Male',
    nationality: 'Indian',
    qualifications: 'Bachelor of Science in Computer Science\nMaster of Business Administration',
    experience: '5+ years in software development\n3+ years in project management\nLed multiple successful tech projects',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Project Management'],
    bio: 'Passionate professional with expertise in technology and business management.',
    linkedin: 'linkedin.com/in/sriramgandra',
    github: 'GitHub.com/sriramgandra',
    website: 'Sriram.com',
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editedProfile, setEditedProfile] = useState(profile)
  const [activeTab, setActiveTab] = useState<'personal' | 'professional' | 'social'>('personal')
  const [newSkill, setNewSkill] = useState('')

  const handleSave = () => {
    setProfile(editedProfile)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedProfile(profile)
    setIsEditing(false)
  }

  const handleFieldChange = (field: keyof typeof profile, value: string | string[]) => {
    setEditedProfile({ ...editedProfile, [field]: value })
  }

  const handleAddSkill = () => {
    if (newSkill.trim() && !editedProfile.skills.includes(newSkill.trim())) {
      setEditedProfile({
        ...editedProfile,
        skills: [...editedProfile.skills, newSkill.trim()],
      })
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skill: string) => {
    setEditedProfile({
      ...editedProfile,
      skills: editedProfile.skills.filter((s) => s !== skill),
    })
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">My Profile</p>
          <h2>Personal Information</h2>
        </div>
        {!isEditing && (
          <button className="primary" onClick={() => setIsEditing(true)}>
            Edit Profile
          </button>
        )}
      </div>

      <div className="profile-content" style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Profile Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          padding: '2rem',
          background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          borderRadius: '16px',
          marginBottom: '2rem',
          border: '1px solid #bae6fd'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: '3rem',
            fontWeight: 'bold',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
          }}>
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>{profile.name}</h2>
            <p style={{ margin: 0, color: '#64748b', fontSize: '1.1rem' }}>{profile.email}</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <span style={{
                padding: '0.5rem 1rem',
                background: '#fff',
                borderRadius: '8px',
                fontSize: '0.9rem',
                border: '1px solid #e2e8f0'
              }}>
                📧 {profile.email}
              </span>
              <span style={{
                padding: '0.5rem 1rem',
                background: '#fff',
                borderRadius: '8px',
                fontSize: '0.9rem',
                border: '1px solid #e2e8f0'
              }}>
                📱 {profile.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        {!isEditing && (
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '2rem',
            borderBottom: '2px solid #e2e8f0'
          }}>
            <button
              onClick={() => setActiveTab('personal')}
              style={{
                padding: '0.75rem 1.5rem',
                background: activeTab === 'personal' ? '#2563eb' : 'transparent',
                color: activeTab === 'personal' ? '#fff' : '#64748b',
                border: 'none',
                borderBottom: activeTab === 'personal' ? '3px solid #2563eb' : '3px solid transparent',
                cursor: 'pointer',
                fontWeight: '600',
                borderRadius: '8px 8px 0 0',
                transition: 'all 0.2s'
              }}
            >
              Personal Details
            </button>
            <button
              onClick={() => setActiveTab('professional')}
              style={{
                padding: '0.75rem 1.5rem',
                background: activeTab === 'professional' ? '#2563eb' : 'transparent',
                color: activeTab === 'professional' ? '#fff' : '#64748b',
                border: 'none',
                borderBottom: activeTab === 'professional' ? '3px solid #2563eb' : '3px solid transparent',
                cursor: 'pointer',
                fontWeight: '600',
                borderRadius: '8px 8px 0 0',
                transition: 'all 0.2s'
              }}
            >
              Professional
            </button>
            <button
              onClick={() => setActiveTab('social')}
              style={{
                padding: '0.75rem 1.5rem',
                background: activeTab === 'social' ? '#2563eb' : 'transparent',
                color: activeTab === 'social' ? '#fff' : '#64748b',
                border: 'none',
                borderBottom: activeTab === 'social' ? '3px solid #2563eb' : '3px solid transparent',
                cursor: 'pointer',
                fontWeight: '600',
                borderRadius: '8px 8px 0 0',
                transition: 'all 0.2s'
              }}
            >
              Social Links
            </button>
          </div>
        )}

        {isEditing ? (
          <div className="form-section">
            {/* Personal Information */}
            <div style={{
              background: '#fff',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#1e293b' }}>Personal Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Full Name</label>
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Email</label>
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Phone</label>
                  <input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Date of Birth</label>
                  <input
                    type="date"
                    value={editedProfile.dateOfBirth}
                    onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Gender</label>
                  <select
                    value={editedProfile.gender}
                    onChange={(e) => handleFieldChange('gender', e.target.value)}
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Nationality</label>
                  <input
                    type="text"
                    value={editedProfile.nationality}
                    onChange={(e) => handleFieldChange('nationality', e.target.value)}
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Address</label>
                <textarea
                  value={editedProfile.address}
                  onChange={(e) => handleFieldChange('address', e.target.value)}
                  className="form-input"
                  rows={3}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'inherit' }}
                />
              </div>
            </div>

            {/* Professional Information */}
            <div style={{
              background: '#fff',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#1e293b' }}>Professional Information</h3>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Bio</label>
                <textarea
                  value={editedProfile.bio}
                  onChange={(e) => handleFieldChange('bio', e.target.value)}
                  className="form-input"
                  rows={3}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'inherit' }}
                />
              </div>
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Qualifications</label>
                <textarea
                  value={editedProfile.qualifications}
                  onChange={(e) => handleFieldChange('qualifications', e.target.value)}
                  className="form-input"
                  rows={4}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'inherit' }}
                />
              </div>
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Experience</label>
                <textarea
                  value={editedProfile.experience}
                  onChange={(e) => handleFieldChange('experience', e.target.value)}
                  className="form-input"
                  rows={5}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'inherit' }}
                />
              </div>
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Skills</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  {editedProfile.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: '0.5rem 1rem',
                        background: '#e0f2fe',
                        color: '#0369a1',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        border: '1px solid #bae6fd'
                      }}
                    >
                      {skill}
                      <button
                        onClick={() => handleRemoveSkill(skill)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#0369a1',
                          cursor: 'pointer',
                          fontSize: '1.2rem',
                          padding: 0,
                          marginLeft: '0.25rem'
                        }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                    placeholder="Add a skill..."
                    style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                  <button
                    onClick={handleAddSkill}
                    className="primary"
                    style={{ padding: '0.75rem 1.5rem' }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div style={{
              background: '#fff',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#1e293b' }}>Social Links</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>LinkedIn</label>
                  <input
                    type="text"
                    value={editedProfile.linkedin}
                    onChange={(e) => handleFieldChange('linkedin', e.target.value)}
                    placeholder="linkedin.com/in/username"
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>GitHub</label>
                  <input
                    type="text"
                    value={editedProfile.github}
                    onChange={(e) => handleFieldChange('github', e.target.value)}
                    placeholder="github.com/username"
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Website</label>
                  <input
                    type="text"
                    value={editedProfile.website}
                    onChange={(e) => handleFieldChange('website', e.target.value)}
                    placeholder="yourwebsite.com"
                    className="form-input"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>
            </div>

            <div className="form-actions" style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button className="primary" onClick={handleSave}>
                Save Changes
              </button>
              <button className="secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="profile-details">
            {activeTab === 'personal' && (
              <div style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #e2e8f0'
              }}>
                <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#1e293b' }}>Personal Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                    <span style={{ display: 'block', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>Full Name</span>
                    <span style={{ color: '#1e293b', fontSize: '1.1rem' }}>{profile.name}</span>
                  </div>
                  <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                    <span style={{ display: 'block', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>Email</span>
                    <span style={{ color: '#1e293b', fontSize: '1.1rem' }}>{profile.email}</span>
                  </div>
                  <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                    <span style={{ display: 'block', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>Phone</span>
                    <span style={{ color: '#1e293b', fontSize: '1.1rem' }}>{profile.phone}</span>
                  </div>
                  <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                    <span style={{ display: 'block', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>Date of Birth</span>
                    <span style={{ color: '#1e293b', fontSize: '1.1rem' }}>{new Date(profile.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                  <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                    <span style={{ display: 'block', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>Gender</span>
                    <span style={{ color: '#1e293b', fontSize: '1.1rem' }}>{profile.gender}</span>
                  </div>
                  <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                    <span style={{ display: 'block', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>Nationality</span>
                    <span style={{ color: '#1e293b', fontSize: '1.1rem' }}>{profile.nationality}</span>
                  </div>
                </div>
                <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <span style={{ display: 'block', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>Address</span>
                  <span style={{ color: '#1e293b', fontSize: '1.1rem' }}>{profile.address}</span>
                </div>
              </div>
            )}

            {activeTab === 'professional' && (
              <div style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #e2e8f0'
              }}>
                <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#1e293b' }}>Professional Information</h3>
                <div style={{ marginBottom: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <h4 style={{ marginTop: 0, marginBottom: '0.5rem', color: '#475569' }}>Bio</h4>
                  <p style={{ margin: 0, color: '#1e293b', lineHeight: '1.6' }}>{profile.bio}</p>
                </div>
                <div style={{ marginBottom: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <h4 style={{ marginTop: 0, marginBottom: '0.5rem', color: '#475569' }}>Qualifications</h4>
                  <div style={{ whiteSpace: 'pre-line', color: '#1e293b', lineHeight: '1.6' }}>
                    {profile.qualifications}
                  </div>
                </div>
                <div style={{ marginBottom: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <h4 style={{ marginTop: 0, marginBottom: '0.5rem', color: '#475569' }}>Experience</h4>
                  <div style={{ whiteSpace: 'pre-line', color: '#1e293b', lineHeight: '1.6' }}>
                    {profile.experience}
                  </div>
                </div>
                <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <h4 style={{ marginTop: 0, marginBottom: '1rem', color: '#475569' }}>Skills</h4>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {profile.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '0.5rem 1rem',
                          background: '#e0f2fe',
                          color: '#0369a1',
                          borderRadius: '20px',
                          fontSize: '0.9rem',
                          border: '1px solid #bae6fd'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'social' && (
              <div style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #e2e8f0'
              }}>
                <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#1e293b' }}>Social Links</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>💼</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', color: '#475569', marginBottom: '0.25rem' }}>LinkedIn</div>
                      <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none' }}>
                        {profile.linkedin}
                      </a>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>💻</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', color: '#475569', marginBottom: '0.25rem' }}>GitHub</div>
                      <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none' }}>
                        {profile.github}
                      </a>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🌐</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', color: '#475569', marginBottom: '0.25rem' }}>Website</div>
                      <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none' }}>
                        {profile.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

