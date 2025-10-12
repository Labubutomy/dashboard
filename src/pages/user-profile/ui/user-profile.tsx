import React from 'react'
import { useUnit } from 'effector-react'
import { userProfileModel } from '../model/user-profile-model'
import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import { Button } from '@shared/ui/button'
import { Input } from '@shared/ui/input'
import { User, Mail, MapPin, Globe, Edit, Save, Star, Bell } from 'lucide-react'

export const UserProfile = () => {
  const {
    $profile,
    $skills,
    $stats,
    $reviews,
    $preferences,
    $isLoading,
    profileUpdated,
    preferencesUpdated,
  } = userProfileModel

  const [profile, skills, stats, reviews, preferences, isLoading] = useUnit([
    $profile,
    $skills,
    $stats,
    $reviews,
    $preferences,
    $isLoading,
  ])

  const [isEditing, setIsEditing] = React.useState(false)
  const [editForm, setEditForm] = React.useState({
    name: '',
    bio: '',
    location: '',
    website: '',
  })

  React.useEffect(() => {
    if (profile) {
      setEditForm({
        name: profile.name,
        bio: profile.bio || '',
        location: profile.location || '',
        website: profile.website || '',
      })
    }
  }, [profile])

  const handleSave = () => {
    profileUpdated(editForm)
    setIsEditing(false)
  }

  const getSkillColor = (category: string) => {
    switch (category) {
      case 'frontend':
        return 'bg-blue-500'
      case 'backend':
        return 'bg-green-500'
      case 'devops':
        return 'bg-purple-500'
      case 'ai-ml':
        return 'bg-orange-500'
      case 'design':
        return 'bg-pink-500'
      default:
        return 'bg-gray-500'
    }
  }

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start space-x-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                {profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt="Avatar"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-gray-400" />
                )}
              </div>
              <Button size="sm" className="absolute -bottom-2 -right-2">
                <Edit className="w-3 h-3" />
              </Button>
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  {isEditing ? (
                    <Input
                      value={editForm.name}
                      onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                      className="text-2xl font-bold"
                    />
                  ) : (
                    <h1 className="text-2xl font-bold">{profile?.name}</h1>
                  )}
                  <p className="text-gray-600">{profile?.email}</p>
                </div>
                <div className="flex space-x-2">
                  {isEditing ? (
                    <>
                      <Button onClick={handleSave}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => setIsEditing(true)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {isEditing ? (
                    <Input
                      value={editForm.location}
                      onChange={e => setEditForm({ ...editForm, location: e.target.value })}
                      placeholder="Location"
                    />
                  ) : (
                    <span className="text-sm">{profile?.location || 'Not specified'}</span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-gray-400" />
                  {isEditing ? (
                    <Input
                      value={editForm.website}
                      onChange={e => setEditForm({ ...editForm, website: e.target.value })}
                      placeholder="Website"
                    />
                  ) : (
                    <span className="text-sm">{profile?.website || 'Not specified'}</span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">{profile?.role}</span>
                </div>
              </div>

              {isEditing ? (
                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <textarea
                    value={editForm.bio}
                    onChange={e => setEditForm({ ...editForm, bio: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-md"
                    rows={3}
                    placeholder="Tell us about yourself..."
                  />
                </div>
              ) : (
                <p className="text-gray-700">{profile?.bio || 'No bio available'}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stats & Analytics */}
        <Card>
          <CardHeader>
            <CardTitle>Stats & Analytics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{stats.tasksCompleted}</div>
                <div className="text-sm text-gray-600">Tasks Completed</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{stats.averageRating}/5</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{stats.acceptanceRate}%</div>
                <div className="text-sm text-gray-600">Acceptance Rate</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">${stats.totalEarned}</div>
                <div className="text-sm text-gray-600">Total Earned</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Response Time</span>
                <span className="text-sm text-gray-600">{stats.responseTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Reputation Score</span>
                <span className="text-sm text-gray-600">{stats.reputationScore}/100</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skill Management */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {skills.map(skill => (
              <div key={skill.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">{skill.name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{skill.level}%</span>
                    <Button size="sm" variant="outline">
                      <Edit className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getSkillColor(skill.category)}`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Add New Skill
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Rating History */}
      <Card>
        <CardHeader>
          <CardTitle>Rating History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reviews.map(review => (
              <div key={review.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{review.reviewer}</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-sm text-gray-700">{review.comment}</p>

                {review.response ? (
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="text-sm text-gray-600">
                      <strong>Your response:</strong> {review.response}
                    </p>
                  </div>
                ) : (
                  <div className="flex space-x-2">
                    <Input placeholder="Respond to this review..." className="flex-1" />
                    <Button size="sm">Respond</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Email notifications</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.email}
                  onChange={e => preferencesUpdated({ email: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span>Push notifications</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.push}
                  onChange={e => preferencesUpdated({ push: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>SMS notifications</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.sms}
                  onChange={e => preferencesUpdated({ sms: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Quiet Hours</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.quietHours.enabled}
                  onChange={e =>
                    preferencesUpdated({
                      quietHours: { ...preferences.quietHours, enabled: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {preferences.quietHours.enabled && (
              <div className="flex items-center space-x-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">From</label>
                  <Input
                    type="time"
                    value={preferences.quietHours.start}
                    onChange={e =>
                      preferencesUpdated({
                        quietHours: { ...preferences.quietHours, start: e.target.value },
                      })
                    }
                    className="w-24"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">To</label>
                  <Input
                    type="time"
                    value={preferences.quietHours.end}
                    onChange={e =>
                      preferencesUpdated({
                        quietHours: { ...preferences.quietHours, end: e.target.value },
                      })
                    }
                    className="w-24"
                  />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
