import React, { useState } from 'react';
import Header from '../components/ui/Header';
import Icon from '../components/AppIcon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    organization: user?.user_metadata?.organization || '',
    role: user?.user_metadata?.role || '',
    bio: user?.user_metadata?.bio || '',
    location: user?.user_metadata?.location || '',
    website: user?.user_metadata?.website || '',
    researchInterests: user?.user_metadata?.research_interests || [],
    expertise: user?.user_metadata?.expertise || 'intermediate'
  });

  const [newInterest, setNewInterest] = useState('');

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddInterest = () => {
    if (newInterest.trim() && !profileData.researchInterests.includes(newInterest.trim())) {
      setProfileData(prev => ({
        ...prev,
        researchInterests: [...prev.researchInterests, newInterest.trim()]
      }));
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (interest) => {
    setProfileData(prev => ({
      ...prev,
      researchInterests: prev.researchInterests.filter(i => i !== interest)
    }));
  };

  const handleSave = () => {
    // Save profile logic here
    console.log('Saving profile:', profileData);
    setIsEditing(false);
    // Show success message
  };

  const handleCancel = () => {
    // Reset to original data
    setProfileData({
      fullName: user?.user_metadata?.full_name || '',
      email: user?.email || '',
      organization: user?.user_metadata?.organization || '',
      role: user?.user_metadata?.role || '',
      bio: user?.user_metadata?.bio || '',
      location: user?.user_metadata?.location || '',
      website: user?.user_metadata?.website || '',
      researchInterests: user?.user_metadata?.research_interests || [],
      expertise: user?.user_metadata?.expertise || 'intermediate'
    });
    setIsEditing(false);
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-4xl mx-auto p-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Profile</h1>
            <p className="text-text-secondary">
              Manage your account information and research preferences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
                <div className="text-center">
                  {/* Avatar */}
                  <div className="w-24 h-24 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {getInitials(profileData.fullName || 'User')}
                  </div>
                  
                  <h2 className="text-xl font-semibold text-primary mb-1">
                    {profileData.fullName || 'User Name'}
                  </h2>
                  <p className="text-text-secondary text-sm mb-2">
                    {profileData.role || 'Researcher'}
                  </p>
                  <p className="text-text-secondary text-sm mb-4">
                    {profileData.organization || 'Organization'}
                  </p>

                  {/* Quick Stats */}
                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Member since</span>
                      <span className="text-primary font-medium">
                        {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Data queries</span>
                      <span className="text-primary font-medium">1,247</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Visualizations</span>
                      <span className="text-primary font-medium">89</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Saved searches</span>
                      <span className="text-primary font-medium">23</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <Icon name="User" size={20} className="text-accent" />
                    <h2 className="text-xl font-semibold text-primary">Basic Information</h2>
                  </div>
                  {!isEditing && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(true)}
                      iconName="Edit"
                    >
                      Edit
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Full Name
                    </label>
                    <Input
                      value={profileData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Organization
                    </label>
                    <Input
                      value={profileData.organization}
                      onChange={(e) => handleInputChange('organization', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Role
                    </label>
                    <Input
                      value={profileData.role}
                      onChange={(e) => handleInputChange('role', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Location
                    </label>
                    <Input
                      value={profileData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Website
                    </label>
                    <Input
                      value={profileData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      disabled={!isEditing}
                      placeholder="https://example.com"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-primary mb-2">
                    Bio
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent disabled:opacity-50 disabled:cursor-not-allowed"
                    rows={4}
                    value={profileData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    disabled={!isEditing}
                    placeholder="Tell us about your research interests and background..."
                  />
                </div>
              </div>

              {/* Research Interests */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <Icon name="Search" size={20} className="text-accent" />
                  <h2 className="text-xl font-semibold text-primary">Research Interests</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {profileData.researchInterests.map((interest, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center space-x-2 px-3 py-1 bg-accent/10 text-accent text-sm rounded-full"
                      >
                        <span>{interest}</span>
                        {isEditing && (
                          <button
                            onClick={() => handleRemoveInterest(interest)}
                            className="text-accent hover:text-accent/70"
                          >
                            <Icon name="X" size={14} />
                          </button>
                        )}
                      </span>
                    ))}
                  </div>

                  {isEditing && (
                    <div className="flex space-x-2">
                      <Input
                        value={newInterest}
                        onChange={(e) => setNewInterest(e.target.value)}
                        placeholder="Add research interest..."
                        onKeyPress={(e) => e.key === 'Enter' && handleAddInterest()}
                      />
                      <Button
                        onClick={handleAddInterest}
                        disabled={!newInterest.trim()}
                        iconName="Plus"
                      >
                        Add
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Expertise Level */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <Icon name="Award" size={20} className="text-accent" />
                  <h2 className="text-xl font-semibold text-primary">Expertise Level</h2>
                </div>

                <div className="space-y-3">
                  {[
                    { value: 'beginner', label: 'Beginner', description: 'New to oceanographic data analysis' },
                    { value: 'intermediate', label: 'Intermediate', description: 'Some experience with ocean data' },
                    { value: 'expert', label: 'Expert', description: 'Advanced user with extensive experience' }
                  ].map((level) => (
                    <label
                      key={level.value}
                      className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                        profileData.expertise === level.value
                          ? 'border-accent bg-accent/5'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="expertise"
                        value={level.value}
                        checked={profileData.expertise === level.value}
                        onChange={(e) => handleInputChange('expertise', e.target.value)}
                        disabled={!isEditing}
                        className="text-accent focus:ring-accent"
                      />
                      <div>
                        <div className="font-medium text-primary">{level.label}</div>
                        <div className="text-sm text-text-secondary">{level.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              {isEditing && (
                <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    iconName="Save"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Save Changes
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
