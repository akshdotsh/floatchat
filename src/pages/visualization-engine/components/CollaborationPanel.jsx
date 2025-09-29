import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const CollaborationPanel = ({ isOpen, onClose, currentView }) => {
  const [shareMethod, setShareMethod] = useState('link');
  const [collaborators, setCollaborators] = useState([]);
  const [newCollaboratorEmail, setNewCollaboratorEmail] = useState('');
  const [viewName, setViewName] = useState('Ocean Temperature Analysis');
  const [viewDescription, setViewDescription] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  const mockCollaborators = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      email: 'sarah.chen@oceaninst.edu',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      role: 'Editor',
      status: 'online'
    },
    {
      id: 2,
      name: 'Prof. Michael Rodriguez',
      email: 'm.rodriguez@marinelab.org',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      role: 'Viewer',
      status: 'offline'
    },
    {
      id: 3,
      name: 'Dr. Emily Watson',
      email: 'e.watson@climateresearch.gov',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      role: 'Editor',
      status: 'online'
    }
  ];

  const shareOptions = [
    { id: 'link', name: 'Share Link', icon: 'Link', description: 'Generate a shareable URL' },
    { id: 'embed', name: 'Embed Code', icon: 'Code', description: 'Embed in websites or presentations' },
    { id: 'email', name: 'Email Invite', icon: 'Mail', description: 'Send direct invitations' },
    { id: 'export', name: 'Export Package', icon: 'Package', description: 'Download complete view package' }
  ];

  const permissions = [
    { id: 'view', name: 'View Only', description: 'Can view the visualization' },
    { id: 'comment', name: 'Comment', description: 'Can add comments and annotations' },
    { id: 'edit', name: 'Edit', description: 'Can modify layers and settings' },
    { id: 'admin', name: 'Admin', description: 'Full access including sharing' }
  ];

  const handleAddCollaborator = () => {
    if (newCollaboratorEmail) {
      const newCollaborator = {
        id: Date.now(),
        name: newCollaboratorEmail?.split('@')?.[0],
        email: newCollaboratorEmail,
        avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150`,
        role: 'Viewer',
        status: 'pending'
      };
      setCollaborators([...collaborators, newCollaborator]);
      setNewCollaboratorEmail('');
    }
  };

  const generateShareLink = () => {
    const baseUrl = window.location?.origin;
    const viewId = Math.random()?.toString(36)?.substr(2, 9);
    return `${baseUrl}/shared-view/${viewId}`;
  };

  const generateEmbedCode = () => {
    const shareLink = generateShareLink();
    return `<iframe src="${shareLink}" width="800" height="600" frameborder="0"></iframe>`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
              <Icon name="Share" size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-primary">Share & Collaborate</h2>
              <p className="text-sm text-text-secondary">Share your visualization with colleagues</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Share Options */}
            <div className="space-y-6">
              {/* View Details */}
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3">View Details</h3>
                <div className="space-y-3">
                  <Input
                    label="View Name"
                    value={viewName}
                    onChange={(e) => setViewName(e?.target?.value)}
                    placeholder="Enter a descriptive name"
                  />
                  <Input
                    label="Description (Optional)"
                    value={viewDescription}
                    onChange={(e) => setViewDescription(e?.target?.value)}
                    placeholder="Describe what this visualization shows"
                  />
                  
                  <label className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer transition-colors duration-200">
                    <input
                      type="checkbox"
                      checked={isPublic}
                      onChange={(e) => setIsPublic(e?.target?.checked)}
                      className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
                    />
                    <div>
                      <div className="text-sm font-medium text-primary">Make Public</div>
                      <div className="text-xs text-text-secondary">Anyone with the link can view</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Share Methods */}
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3">Share Method</h3>
                <div className="space-y-2">
                  {shareOptions?.map((option) => (
                    <button
                      key={option?.id}
                      onClick={() => setShareMethod(option?.id)}
                      className={`flex items-start space-x-3 w-full p-3 rounded-lg border transition-all duration-200 ${
                        shareMethod === option?.id
                          ? 'border-accent bg-accent/5 text-accent' :'border-border hover:border-accent/50 text-text-secondary hover:text-primary'
                      }`}
                    >
                      <Icon name={option?.icon} size={18} className="mt-0.5 flex-shrink-0" />
                      <div className="text-left">
                        <div className="font-medium">{option?.name}</div>
                        <div className="text-xs opacity-70">{option?.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Share Content */}
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3">
                  {shareMethod === 'link' && 'Share Link'}
                  {shareMethod === 'embed' && 'Embed Code'}
                  {shareMethod === 'email' && 'Email Invitation'}
                  {shareMethod === 'export' && 'Export Package'}
                </h3>
                
                {shareMethod === 'link' && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Input
                        value={generateShareLink()}
                        readOnly
                        className="font-mono text-sm"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigator.clipboard?.writeText(generateShareLink())}
                        iconName="Copy"
                      >
                        Copy
                      </Button>
                    </div>
                    <div className="text-xs text-text-secondary">
                      Link expires in 30 days. Recipients will need to sign in to view.
                    </div>
                  </div>
                )}

                {shareMethod === 'embed' && (
                  <div className="space-y-3">
                    <textarea
                      value={generateEmbedCode()}
                      readOnly
                      className="w-full h-24 p-3 text-sm font-mono bg-muted border border-border rounded-lg resize-none"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigator.clipboard?.writeText(generateEmbedCode())}
                      iconName="Copy"
                    >
                      Copy Embed Code
                    </Button>
                  </div>
                )}

                {shareMethod === 'email' && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Input
                        placeholder="colleague@university.edu"
                        value={newCollaboratorEmail}
                        onChange={(e) => setNewCollaboratorEmail(e?.target?.value)}
                        onKeyPress={(e) => e?.key === 'Enter' && handleAddCollaborator()}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleAddCollaborator}
                        iconName="Plus"
                      >
                        Add
                      </Button>
                    </div>
                    <Button
                      variant="default"
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                      iconName="Mail"
                    >
                      Send Invitations
                    </Button>
                  </div>
                )}

                {shareMethod === 'export' && (
                  <div className="space-y-3">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-primary mb-2">Package Contents</h4>
                      <div className="space-y-1 text-xs text-text-secondary">
                        <div>• High-resolution visualization images</div>
                        <div>• Raw data files (CSV format)</div>
                        <div>• View configuration (JSON)</div>
                        <div>• Documentation and metadata</div>
                      </div>
                    </div>
                    <Button
                      variant="default"
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                      iconName="Download"
                    >
                      Generate Package
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Collaborators */}
            <div className="space-y-6">
              {/* Current Collaborators */}
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3">Current Collaborators</h3>
                <div className="space-y-3">
                  {mockCollaborators?.map((collaborator) => (
                    <div key={collaborator?.id} className="flex items-center space-x-3 p-3 rounded-lg border border-border">
                      <div className="relative">
                        <Image
                          src={collaborator?.avatar}
                          alt={collaborator?.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card ${
                          collaborator?.status === 'online' ? 'bg-success' : 
                          collaborator?.status === 'pending' ? 'bg-warning' : 'bg-muted'
                        }`}></div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-primary truncate">{collaborator?.name}</div>
                        <div className="text-xs text-text-secondary truncate">{collaborator?.email}</div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <select className="text-xs bg-background border border-border rounded px-2 py-1">
                          <option value="viewer">Viewer</option>
                          <option value="editor">Editor</option>
                          <option value="admin">Admin</option>
                        </select>
                        <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
                      </div>
                    </div>
                  ))}
                  
                  {collaborators?.map((collaborator) => (
                    <div key={collaborator?.id} className="flex items-center space-x-3 p-3 rounded-lg border border-border bg-muted/30">
                      <div className="relative">
                        <Image
                          src={collaborator?.avatar}
                          alt={collaborator?.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-warning rounded-full border-2 border-card"></div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-primary truncate">{collaborator?.name}</div>
                        <div className="text-xs text-text-secondary truncate">{collaborator?.email}</div>
                        <div className="text-xs text-warning">Invitation pending</div>
                      </div>
                      
                      <Button variant="ghost" size="sm" iconName="X" onClick={() => {
                        setCollaborators(collaborators?.filter(c => c?.id !== collaborator?.id));
                      }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Permission Levels */}
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3">Permission Levels</h3>
                <div className="space-y-2">
                  {permissions?.map((permission) => (
                    <div key={permission?.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/20">
                      <Icon name="Shield" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-primary">{permission?.name}</div>
                        <div className="text-xs text-text-secondary">{permission?.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Log */}
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3">Recent Activity</h3>
                <div className="space-y-2">
                  <div className="flex items-start space-x-3 p-2 text-xs">
                    <Icon name="Eye" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium">Dr. Sarah Chen</span> viewed this visualization
                      <div className="text-text-secondary">2 hours ago</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-2 text-xs">
                    <Icon name="MessageCircle" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium">Prof. Michael Rodriguez</span> added a comment
                      <div className="text-text-secondary">1 day ago</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-2 text-xs">
                    <Icon name="Download" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium">Dr. Emily Watson</span> exported data
                      <div className="text-text-secondary">3 days ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-border mt-6">
            <div className="text-sm text-text-secondary">
              Changes are saved automatically
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button
                variant="default"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                iconName="Share"
              >
                Share View
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborationPanel;