import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Users, MessageCircle, Calendar, AlertTriangle, Shield, Activity, Brain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AdminDashboardProps {
  // Props for controlling different views and actions
}

export function AdminDashboard({}: AdminDashboardProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  // Mock analytics data - in real app this would come from API
  const overviewStats = [
    {
      title: "Active Users",
      value: "2,847",
      change: "+12%",
      trend: "up",
      icon: Users,
      description: "Weekly active users"
    },
    {
      title: "Chat Sessions",
      value: "1,293",
      change: "+18%", 
      trend: "up",
      icon: MessageCircle,
      description: "AI chat interactions"
    },
    {
      title: "Appointments",
      value: "486",
      change: "+8%",
      trend: "up",
      icon: Calendar,
      description: "Counseling sessions booked"
    },
    {
      title: "High Risk Screenings",
      value: "127",
      change: "-5%",
      trend: "down",
      icon: AlertTriangle,
      description: "Requiring follow-up"
    }
  ];

  const riskDistribution = [
    { name: 'Low Risk', value: 65, count: 1849, color: '#22c55e' },
    { name: 'Medium Risk', value: 25, count: 711, color: '#eab308' },
    { name: 'High Risk', value: 10, count: 284, color: '#ef4444' }
  ];

  const weeklyTrends = [
    { week: 'Week 1', screenings: 245, sessions: 89, chats: 156 },
    { week: 'Week 2', screenings: 289, sessions: 95, chats: 201 },
    { week: 'Week 3', screenings: 312, sessions: 102, chats: 234 },
    { week: 'Week 4', screenings: 298, sessions: 108, chats: 267 }
  ];

  const topConcerns = [
    { concern: 'Anxiety', count: 487, percentage: 34 },
    { concern: 'Depression', count: 356, percentage: 25 },
    { concern: 'Academic Stress', count: 298, percentage: 21 },
    { concern: 'Sleep Issues', count: 234, percentage: 16 },
    { concern: 'Relationships', count: 187, percentage: 13 },
    { concern: 'Self-Esteem', count: 156, percentage: 11 }
  ];

  const anonymousStats = {
    totalUsers: 2847,
    anonymousUsers: 1423,
    identifiedUsers: 1424,
    anonymousPercentage: 50
  };

  const escalationAlerts = [
    {
      id: '1',
      type: 'crisis',
      message: 'High-risk screening detected - immediate follow-up required',
      timestamp: '2 minutes ago',
      handled: false
    },
    {
      id: '2', 
      type: 'pattern',
      message: 'Unusual spike in anxiety-related chat sessions',
      timestamp: '15 minutes ago',
      handled: false
    },
    {
      id: '3',
      type: 'system',
      message: 'Chat flagging system triggered for review',
      timestamp: '1 hour ago',
      handled: true
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Synapse Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Anonymous mental health insights and system monitoring
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={selectedTimeframe === 'week' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTimeframe('week')}
            data-testid="button-timeframe-week"
          >
            Week
          </Button>
          <Button
            variant={selectedTimeframe === 'month' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTimeframe('month')}
            data-testid="button-timeframe-month"
          >
            Month
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((stat, index) => (
          <Card key={index} className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className={`${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
                from last {selectedTimeframe}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alerts */}
      {escalationAlerts.filter(alert => !alert.handled).length > 0 && (
        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Active Alerts ({escalationAlerts.filter(alert => !alert.handled).length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {escalationAlerts.filter(alert => !alert.handled).map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                </div>
                <Button size="sm" data-testid={`button-handle-alert-${alert.id}`}>
                  Handle
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="interventions">Interventions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Risk Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Risk Assessment Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percentage }) => `${name}: ${percentage}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {riskDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value, name) => [`${value}%`, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  {riskDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.count} users</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Concerns */}
            <Card>
              <CardHeader>
                <CardTitle>Most Common Concerns</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {topConcerns.map((concern, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{concern.concern}</span>
                      <span className="text-muted-foreground">{concern.count} mentions</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${concern.percentage * 2}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  User Privacy Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Anonymous Users</span>
                    <Badge variant="secondary">
                      {anonymousStats.anonymousUsers} ({anonymousStats.anonymousPercentage}%)
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Identified Users</span>
                    <Badge variant="secondary">
                      {anonymousStats.identifiedUsers} ({100 - anonymousStats.anonymousPercentage}%)
                    </Badge>
                  </div>
                </div>
                
                <div className="w-full bg-muted rounded-full h-3 mt-4">
                  <div 
                    className="bg-primary h-3 rounded-full"
                    style={{ width: `${anonymousStats.anonymousPercentage}%` }}
                  />
                </div>
                
                <p className="text-xs text-muted-foreground mt-2">
                  High anonymity preference indicates strong privacy-first approach effectiveness
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Privacy Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <div>
                      <p className="font-medium text-sm text-green-800 dark:text-green-200">
                        Data Retention Compliance
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-400">
                        All chat logs auto-deleted after 30 days
                      </p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20">
                      100%
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <div>
                      <p className="font-medium text-sm text-blue-800 dark:text-blue-200">
                        Anonymous Analytics
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        All metrics aggregated & de-identified
                      </p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20">
                      Active
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Platform Usage Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="screenings" 
                      stroke="#2563eb" 
                      strokeWidth={2}
                      name="Mental Health Screenings"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="sessions" 
                      stroke="#dc2626" 
                      strokeWidth={2}
                      name="Counseling Sessions"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="chats" 
                      stroke="#16a34a" 
                      strokeWidth={2}
                      name="AI Chat Sessions"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interventions" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Crisis Interventions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Active Crisis Cases</p>
                      <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
                    </div>
                    <Badge variant="destructive">3</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Escalated This Week</p>
                      <p className="text-xs text-muted-foreground">High-risk screenings</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">12</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Successfully Resolved</p>
                      <p className="text-xs text-muted-foreground">Follow-up completed</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">47</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">AI Response Time</span>
                    <Badge variant="outline">1.2s avg</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Database Performance</span>
                    <Badge className="bg-green-100 text-green-800">Optimal</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Security Scans</span>
                    <Badge variant="outline">Daily</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Uptime</span>
                    <Badge className="bg-green-100 text-green-800">99.9%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}