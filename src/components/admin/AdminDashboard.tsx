import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Package, 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock,
  Eye
} from 'lucide-react';

const stats = [
  {
    name: 'Total Users',
    value: '12,543',
    change: '+12%',
    changeType: 'increase',
    icon: Users,
  },
  {
    name: 'Active Sellers',
    value: '1,234',
    change: '+8%',
    changeType: 'increase',
    icon: Package,
  },
  {
    name: 'Monthly Revenue',
    value: '$45,231',
    change: '+23%',
    changeType: 'increase',
    icon: DollarSign,
  },
  {
    name: 'Conversion Rate',
    value: '3.24%',
    change: '+0.5%',
    changeType: 'increase',
    icon: TrendingUp,
  },
];

const pendingApprovals = [
  {
    id: 1,
    product: 'Wireless Headphones Pro',
    seller: 'TechStore Inc.',
    category: 'Electronics',
    price: '$299.99',
    submitted: '2 hours ago',
  },
  {
    id: 2,
    product: 'Organic Cotton T-Shirt',
    seller: 'EcoFashion Co.',
    category: 'Clothing',
    price: '$34.99',
    submitted: '4 hours ago',
  },
  {
    id: 3,
    product: 'Smart Home Hub',
    seller: 'HomeAuto Ltd.',
    category: 'Electronics',
    price: '$149.99',
    submitted: '6 hours ago',
  },
];

const recentActivity = [
  {
    id: 1,
    action: 'Product approved',
    item: 'Gaming Laptop X1',
    user: 'Admin',
    time: '5 minutes ago',
    type: 'approval',
  },
  {
    id: 2,
    action: 'New seller registration',
    item: 'Digital Arts Studio',
    user: 'System',
    time: '15 minutes ago',
    type: 'registration',
  },
  {
    id: 3,
    action: 'Product rejected',
    item: 'Counterfeit Watch',
    user: 'Admin',
    time: '30 minutes ago',
    type: 'rejection',
  },
  {
    id: 4,
    action: 'Support ticket resolved',
    item: 'Payment Issue #12345',
    user: 'Support Team',
    time: '1 hour ago',
    type: 'support',
  },
];

export function AdminDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground">Monitor your platform's performance and activities</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="border border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-success">{stat.change} from last month</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-full">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Approvals */}
        <Card className="border border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Pending Product Approvals</CardTitle>
            <Badge variant="secondary" className="bg-warning/10 text-warning">
              <Clock className="w-3 h-3 mr-1" />
              {pendingApprovals.length} pending
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium text-foreground">{item.product}</p>
                  <p className="text-sm text-muted-foreground">by {item.seller}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Badge variant="outline" className="text-xs">{item.category}</Badge>
                    <span>•</span>
                    <span>{item.price}</span>
                    <span>•</span>
                    <span>{item.submitted}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button size="sm" className="h-8 w-8 p-0 bg-success hover:bg-success/90">
                    <CheckCircle className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="destructive" className="h-8 w-8 p-0">
                    <AlertCircle className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'approval' ? 'bg-success' :
                  activity.type === 'rejection' ? 'bg-destructive' :
                  activity.type === 'registration' ? 'bg-primary' :
                  'bg-warning'
                }`} />
                <div className="flex-1 space-y-1">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{activity.action}:</span> {activity.item}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    by {activity.user} • {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}