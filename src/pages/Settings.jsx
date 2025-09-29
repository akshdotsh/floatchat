import React, { useState } from 'react';
import Header from '../components/ui/Header';
import Icon from '../components/AppIcon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Checkbox } from '../components/ui/Checkbox';
import Select from '../components/ui/Select';

const Settings = () => {
  const [settings, setSettings] = useState({
    // General Settings
    theme: 'system',
    language: 'en',
    timezone: 'UTC',
    notifications: {
      email: true,
      push: true,
      dataUpdates: true,
      systemAlerts: false
    },
    // Data Settings
    defaultRegion: 'global',
    autoRefresh: true,
    refreshInterval: 300,
    dataQuality: 'all',
    // Visualization Settings
    defaultView: 'globe',
    animationSpeed: 'normal',
    showGridlines: true,
    showLabels: true,
    // Privacy Settings
    dataSharing: false,
    analytics: true,
    crashReporting: true
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleNestedSettingChange = (parentKey, childKey, value) => {
    setSettings(prev => ({
      ...prev,
      [parentKey]: {
        ...prev[parentKey],
        [childKey]: value
      }
    }));
  };

  const handleSave = () => {
    // Save settings logic here
    console.log('Saving settings:', settings);
    // Show success message
  };

  const handleReset = () => {
    // Reset to default settings
    setSettings({
      theme: 'system',
      language: 'en',
      timezone: 'UTC',
      notifications: {
        email: true,
        push: true,
        dataUpdates: true,
        systemAlerts: false
      },
      defaultRegion: 'global',
      autoRefresh: true,
      refreshInterval: 300,
      dataQuality: 'all',
      defaultView: 'globe',
      animationSpeed: 'normal',
      showGridlines: true,
      showLabels: true,
      dataSharing: false,
      analytics: true,
      crashReporting: true
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-4xl mx-auto p-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Settings</h1>
            <p className="text-text-secondary">
              Customize your FloatChat experience and manage your preferences
            </p>
          </div>

          <div className="space-y-8">
            {/* General Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <Icon name="Settings" size={20} className="text-accent" />
                <h2 className="text-xl font-semibold text-primary">General</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Theme
                  </label>
                  <Select
                    options={[
                      { value: 'light', label: 'Light' },
                      { value: 'dark', label: 'Dark' },
                      { value: 'system', label: 'System' }
                    ]}
                    value={settings.theme}
                    onChange={(value) => handleSettingChange('theme', value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Language
                  </label>
                  <Select
                    options={[
                      { value: 'en', label: 'English' },
                      { value: 'es', label: 'Spanish' },
                      { value: 'fr', label: 'French' },
                      { value: 'de', label: 'German' }
                    ]}
                    value={settings.language}
                    onChange={(value) => handleSettingChange('language', value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Timezone
                  </label>
                  <Select
                    options={[
                      { value: 'UTC', label: 'UTC' },
                      { value: 'EST', label: 'Eastern Time' },
                      { value: 'PST', label: 'Pacific Time' },
                      { value: 'GMT', label: 'Greenwich Mean Time' }
                    ]}
                    value={settings.timezone}
                    onChange={(value) => handleSettingChange('timezone', value)}
                  />
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <Icon name="Bell" size={20} className="text-accent" />
                <h2 className="text-xl font-semibold text-primary">Notifications</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Email Notifications</h3>
                    <p className="text-xs text-text-secondary">Receive updates via email</p>
                  </div>
                  <Checkbox
                    checked={settings.notifications.email}
                    onChange={(checked) => handleNestedSettingChange('notifications', 'email', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Push Notifications</h3>
                    <p className="text-xs text-text-secondary">Browser push notifications</p>
                  </div>
                  <Checkbox
                    checked={settings.notifications.push}
                    onChange={(checked) => handleNestedSettingChange('notifications', 'push', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Data Updates</h3>
                    <p className="text-xs text-text-secondary">New data available alerts</p>
                  </div>
                  <Checkbox
                    checked={settings.notifications.dataUpdates}
                    onChange={(checked) => handleNestedSettingChange('notifications', 'dataUpdates', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">System Alerts</h3>
                    <p className="text-xs text-text-secondary">System maintenance and updates</p>
                  </div>
                  <Checkbox
                    checked={settings.notifications.systemAlerts}
                    onChange={(checked) => handleNestedSettingChange('notifications', 'systemAlerts', checked)}
                  />
                </div>
              </div>
            </div>

            {/* Data Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <Icon name="Database" size={20} className="text-accent" />
                <h2 className="text-xl font-semibold text-primary">Data Preferences</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Default Region
                  </label>
                  <Select
                    options={[
                      { value: 'global', label: 'Global' },
                      { value: 'north-atlantic', label: 'North Atlantic' },
                      { value: 'pacific', label: 'Pacific Ocean' },
                      { value: 'arctic', label: 'Arctic' }
                    ]}
                    value={settings.defaultRegion}
                    onChange={(value) => handleSettingChange('defaultRegion', value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Data Quality Filter
                  </label>
                  <Select
                    options={[
                      { value: 'all', label: 'All Data' },
                      { value: 'good', label: 'Good Quality Only' },
                      { value: 'excellent', label: 'Excellent Quality Only' }
                    ]}
                    value={settings.dataQuality}
                    onChange={(value) => handleSettingChange('dataQuality', value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Auto Refresh Interval (seconds)
                  </label>
                  <Input
                    type="number"
                    value={settings.refreshInterval}
                    onChange={(e) => handleSettingChange('refreshInterval', parseInt(e.target.value))}
                    min="60"
                    max="3600"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Auto Refresh</h3>
                    <p className="text-xs text-text-secondary">Automatically refresh data</p>
                  </div>
                  <Checkbox
                    checked={settings.autoRefresh}
                    onChange={(checked) => handleSettingChange('autoRefresh', checked)}
                  />
                </div>
              </div>
            </div>

            {/* Visualization Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <Icon name="Globe" size={20} className="text-accent" />
                <h2 className="text-xl font-semibold text-primary">Visualization</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Default View
                  </label>
                  <Select
                    options={[
                      { value: 'globe', label: '3D Globe' },
                      { value: 'map', label: '2D Map' },
                      { value: 'chart', label: 'Charts' }
                    ]}
                    value={settings.defaultView}
                    onChange={(value) => handleSettingChange('defaultView', value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Animation Speed
                  </label>
                  <Select
                    options={[
                      { value: 'slow', label: 'Slow' },
                      { value: 'normal', label: 'Normal' },
                      { value: 'fast', label: 'Fast' }
                    ]}
                    value={settings.animationSpeed}
                    onChange={(value) => handleSettingChange('animationSpeed', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Show Gridlines</h3>
                    <p className="text-xs text-text-secondary">Display coordinate gridlines</p>
                  </div>
                  <Checkbox
                    checked={settings.showGridlines}
                    onChange={(checked) => handleSettingChange('showGridlines', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Show Labels</h3>
                    <p className="text-xs text-text-secondary">Display location labels</p>
                  </div>
                  <Checkbox
                    checked={settings.showLabels}
                    onChange={(checked) => handleSettingChange('showLabels', checked)}
                  />
                </div>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <Icon name="Shield" size={20} className="text-accent" />
                <h2 className="text-xl font-semibold text-primary">Privacy & Analytics</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Data Sharing</h3>
                    <p className="text-xs text-text-secondary">Share anonymized data for research</p>
                  </div>
                  <Checkbox
                    checked={settings.dataSharing}
                    onChange={(checked) => handleSettingChange('dataSharing', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Usage Analytics</h3>
                    <p className="text-xs text-text-secondary">Help improve the platform</p>
                  </div>
                  <Checkbox
                    checked={settings.analytics}
                    onChange={(checked) => handleSettingChange('analytics', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Crash Reporting</h3>
                    <p className="text-xs text-text-secondary">Send crash reports automatically</p>
                  </div>
                  <Checkbox
                    checked={settings.crashReporting}
                    onChange={(checked) => handleSettingChange('crashReporting', checked)}
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={handleReset}
                iconName="RotateCcw"
              >
                Reset to Defaults
              </Button>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => window.history.back()}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  iconName="Save"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Save Settings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
