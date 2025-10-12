import { useUnit } from 'effector-react'
import { developerDashboardModel } from '../model/developer-dashboard-model'
import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import { Button } from '@shared/ui/button'
import { Target, DollarSign, Upload, CheckCircle, AlertCircle, Play } from 'lucide-react'

export const DeveloperDashboard = () => {
  const { $skills, $availableTasks, $myTasks, $stats, taskClaimed } = developerDashboardModel

  const [skills, availableTasks, myTasks, stats] = useUnit([
    $skills,
    $availableTasks,
    $myTasks,
    $stats,
  ])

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
      default:
        return 'bg-gray-500'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'assigned':
        return 'bg-blue-100 text-blue-800'
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800'
      case 'validation':
        return 'bg-purple-100 text-purple-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.tasksCompleted}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageRating}/5</div>
            <p className="text-xs text-muted-foreground">+0.3 from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Acceptance Rate</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.acceptanceRate}%</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalEarned}</div>
            <p className="text-xs text-muted-foreground">+18% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Match Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {skills.map(skill => (
              <div key={skill.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">{skill.name}</span>
                  <span className="text-sm text-gray-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getSkillColor(skill.category)}`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Available Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Available Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableTasks.map(task => (
              <div key={task.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-green-600">
                      🎯 {task.matchPercentage}% Match
                    </span>
                    <span className="text-sm font-medium text-blue-600">💰 ${task.price}</span>
                    <span className="text-sm font-medium text-gray-600">
                      ⏱️ {task.estimatedTime}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}
                  >
                    {task.priority.toUpperCase()}
                  </span>
                </div>

                <h4 className="font-medium">{task.title}</h4>
                <p className="text-sm text-gray-600 line-clamp-2">{task.description}</p>

                <div className="flex flex-wrap gap-1">
                  {task.technologies.map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    Your strength: Expert ({task.matchPercentage}%)
                  </span>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm" onClick={() => taskClaimed(task.id)}>
                      Take Task
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* My Tasks Board */}
      <Card>
        <CardHeader>
          <CardTitle>My Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {['assigned', 'in-progress', 'validation', 'completed'].map(status => (
              <div key={status} className="space-y-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-sm capitalize">{status.replace('-', ' ')}</h3>
                  <span className="text-xs text-gray-600">
                    {myTasks.filter(task => task.status === status).length} tasks
                  </span>
                </div>

                <div className="space-y-2">
                  {myTasks
                    .filter(task => task.status === status)
                    .map(task => (
                      <div key={task.id} className="border rounded-lg p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-gray-500">#{task.id}</span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}
                          >
                            {task.status.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>

                        <h4 className="font-medium text-sm">{task.title}</h4>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{task.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1">
                            <div
                              className="bg-blue-600 h-1 rounded-full"
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>⏰ {task.timeRemaining}</span>
                          <span>💰 ${task.price}</span>
                        </div>

                        {task.status === 'in-progress' && (
                          <div className="space-y-2">
                            <Button size="sm" className="w-full">
                              <Upload className="w-3 h-3 mr-1" />
                              Upload Files
                            </Button>
                            <Button size="sm" variant="outline" className="w-full">
                              Pre-validate
                            </Button>
                            <Button size="sm" variant="outline" className="w-full">
                              Submit Solution
                            </Button>
                          </div>
                        )}

                        {task.status === 'validation' && (
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-1 text-xs text-purple-600">
                              <Play className="w-3 h-3" />
                              <span>Under Review</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
