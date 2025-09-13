import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Users,
  Store,
  Calendar,
  Search,
  Filter,
  Download,
  CreditCard,
  Percent
} from 'lucide-react';

// Mock API data structure for finance management
const mockFinanceAPI = {
  overview: {
    totalRevenue: 45231.50,
    totalCommission: 2850.75,
    totalPayouts: 42380.75,
    monthlyGrowth: 23.5,
    transactionCount: 1247,
    avgOrderValue: 36.28
  },
  sellerFinancials: [
    {
      sellerId: 1,
      sellerName: 'TechStore Inc.',
      storeName: 'Premium Tech Solutions',
      totalSales: 15420.75,
      commissionRate: 7.5,
      commissionEarned: 1156.56,
      sellerPayout: 14264.19,
      transactionCount: 87,
      avgOrderValue: 177.25,
      lastPayout: '2024-01-01T10:30:00Z',
      status: 'active'
    },
    {
      sellerId: 2,
      sellerName: 'EcoFashion Co.',
      storeName: 'Sustainable Style',
      totalSales: 8950.50,
      commissionRate: 6.5,
      commissionEarned: 581.78,
      sellerPayout: 8368.72,
      transactionCount: 156,
      avgOrderValue: 57.37,
      lastPayout: '2024-01-01T10:30:00Z',
      status: 'active'
    },
    {
      sellerId: 3,
      sellerName: 'HomeAuto Ltd.',
      storeName: 'Smart Living Solutions',
      totalSales: 3420.25,
      commissionRate: 8.0,
      commissionEarned: 273.62,
      sellerPayout: 3146.63,
      transactionCount: 34,
      avgOrderValue: 100.60,
      lastPayout: '2024-01-01T10:30:00Z',
      status: 'pending'
    },
    {
      sellerId: 4,
      sellerName: 'Digital Arts Studio',
      storeName: 'Artistic Expressions',
      totalSales: 12340.00,
      commissionRate: 5.5,
      commissionEarned: 678.70,
      sellerPayout: 11661.30,
      transactionCount: 203,
      avgOrderValue: 60.79,
      lastPayout: '2023-12-15T10:30:00Z',
      status: 'suspended'
    }
  ],
  transactions: [
    {
      id: 'TXN-001',
      sellerId: 1,
      sellerName: 'TechStore Inc.',
      orderAmount: 299.99,
      commissionRate: 7.5,
      commissionAmount: 22.50,
      sellerAmount: 277.49,
      transactionDate: '2024-01-10T14:30:00Z',
      status: 'completed',
      payoutStatus: 'pending'
    },
    {
      id: 'TXN-002',
      sellerId: 2,
      sellerName: 'EcoFashion Co.',
      orderAmount: 89.99,
      commissionRate: 6.5,
      commissionAmount: 5.85,
      sellerAmount: 84.14,
      transactionDate: '2024-01-10T12:15:00Z',
      status: 'completed',
      payoutStatus: 'pending'
    },
    {
      id: 'TXN-003',
      sellerId: 1,
      sellerName: 'TechStore Inc.',
      orderAmount: 149.99,
      commissionRate: 7.5,
      commissionAmount: 11.25,
      sellerAmount: 138.74,
      transactionDate: '2024-01-09T16:45:00Z',
      status: 'completed',
      payoutStatus: 'paid'
    },
    {
      id: 'TXN-004',
      sellerId: 3,
      sellerName: 'HomeAuto Ltd.',
      orderAmount: 149.99,
      commissionRate: 8.0,
      commissionAmount: 12.00,
      sellerAmount: 137.99,
      transactionDate: '2024-01-09T11:20:00Z',
      status: 'refunded',
      payoutStatus: 'reversed'
    }
  ],
  payouts: [
    {
      id: 'POUT-001',
      sellerId: 1,
      sellerName: 'TechStore Inc.',
      amount: 2847.50,
      payoutDate: '2024-01-01T10:30:00Z',
      status: 'completed',
      transactionCount: 18,
      method: 'bank_transfer'
    },
    {
      id: 'POUT-002',
      sellerId: 2,
      sellerName: 'EcoFashion Co.',
      amount: 1654.30,
      payoutDate: '2024-01-01T10:30:00Z',
      status: 'completed',
      transactionCount: 32,
      method: 'bank_transfer'
    },
    {
      id: 'POUT-003',
      sellerId: 4,
      sellerName: 'Digital Arts Studio',
      amount: 892.75,
      payoutDate: '2023-12-15T10:30:00Z',
      status: 'failed',
      transactionCount: 15,
      method: 'bank_transfer'
    }
  ]
};

export function FinanceManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusBadge = (status: string, type: 'seller' | 'transaction' | 'payout' = 'seller') => {
    const statusConfigs = {
      seller: {
        active: { className: 'bg-success/10 text-success' },
        pending: { className: 'bg-warning/10 text-warning' },
        suspended: { className: 'bg-destructive/10 text-destructive' }
      },
      transaction: {
        completed: { className: 'bg-success/10 text-success' },
        pending: { className: 'bg-warning/10 text-warning' },
        refunded: { className: 'bg-destructive/10 text-destructive' }
      },
      payout: {
        completed: { className: 'bg-success/10 text-success' },
        pending: { className: 'bg-warning/10 text-warning' },
        failed: { className: 'bg-destructive/10 text-destructive' },
        paid: { className: 'bg-success/10 text-success' },
        reversed: { className: 'bg-destructive/10 text-destructive' }
      }
    };
    
    const typeConfig = statusConfigs[type];
    const config = (typeConfig as any)[status] || (typeConfig as any)[Object.keys(typeConfig)[0]];
    
    return (
      <Badge variant="outline" className={config.className}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const filteredSellers = mockFinanceAPI.sellerFinancials.filter(seller => {
    const matchesSearch = seller.sellerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.storeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || seller.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Finance Management</h1>
        <p className="text-muted-foreground">Monitor revenue, commissions, and seller payouts</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sellers">Seller Finances</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${mockFinanceAPI.overview.totalRevenue.toFixed(2)}
                    </p>
                    <p className="text-sm text-success flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +{mockFinanceAPI.overview.monthlyGrowth}% from last month
                    </p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-full">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Commission</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${mockFinanceAPI.overview.totalCommission.toFixed(2)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {((mockFinanceAPI.overview.totalCommission / mockFinanceAPI.overview.totalRevenue) * 100).toFixed(1)}% of revenue
                    </p>
                  </div>
                  <div className="p-3 bg-success/10 rounded-full">
                    <Percent className="h-6 w-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Seller Payouts</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${mockFinanceAPI.overview.totalPayouts.toFixed(2)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {mockFinanceAPI.overview.transactionCount} transactions
                    </p>
                  </div>
                  <div className="p-3 bg-warning/10 rounded-full">
                    <CreditCard className="h-6 w-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Top Performing Sellers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockFinanceAPI.sellerFinancials
                  .sort((a, b) => b.totalSales - a.totalSales)
                  .slice(0, 3)
                  .map((seller, index) => (
                    <div key={seller.sellerId} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-primary-foreground">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium">{seller.storeName}</p>
                          <p className="text-sm text-muted-foreground">{seller.sellerName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${seller.totalSales.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{seller.transactionCount} orders</p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sellers" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search sellers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-border rounded-md text-sm bg-background"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Seller Financials Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Store className="w-5 h-5 mr-2" />
                Seller Financial Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Seller</TableHead>
                    <TableHead>Total Sales</TableHead>
                    <TableHead>Commission Rate</TableHead>
                    <TableHead>Commission Earned</TableHead>
                    <TableHead>Seller Payout</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSellers.map((seller) => (
                    <TableRow key={seller.sellerId}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{seller.storeName}</p>
                          <p className="text-sm text-muted-foreground">{seller.sellerName}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold">${seller.totalSales.toFixed(2)}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-primary/10 text-primary">
                          {seller.commissionRate}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold text-success">
                          ${seller.commissionEarned.toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold">
                          ${seller.sellerPayout.toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell>{seller.transactionCount}</TableCell>
                      <TableCell>{getStatusBadge(seller.status, 'seller')}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            Process Payout
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Recent Transactions
                </div>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Seller</TableHead>
                    <TableHead>Order Amount</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Seller Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payout Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockFinanceAPI.transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                      <TableCell>{transaction.sellerName}</TableCell>
                      <TableCell className="font-semibold">${transaction.orderAmount.toFixed(2)}</TableCell>
                      <TableCell className="text-success">
                        ${transaction.commissionAmount.toFixed(2)}
                        <span className="text-muted-foreground text-xs ml-1">
                          ({transaction.commissionRate}%)
                        </span>
                      </TableCell>
                      <TableCell className="font-semibold">${transaction.sellerAmount.toFixed(2)}</TableCell>
                      <TableCell className="text-sm">{formatDateTime(transaction.transactionDate)}</TableCell>
                      <TableCell>{getStatusBadge(transaction.status, 'transaction')}</TableCell>
                      <TableCell>{getStatusBadge(transaction.payoutStatus, 'payout')}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Seller Payouts
                </div>
                <Button className="bg-success hover:bg-success/90">
                  Process Pending Payouts
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payout ID</TableHead>
                    <TableHead>Seller</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Transactions</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockFinanceAPI.payouts.map((payout) => (
                    <TableRow key={payout.id}>
                      <TableCell className="font-mono text-sm">{payout.id}</TableCell>
                      <TableCell>{payout.sellerName}</TableCell>
                      <TableCell className="font-semibold">${payout.amount.toFixed(2)}</TableCell>
                      <TableCell>{payout.transactionCount} orders</TableCell>
                      <TableCell>
                        <Badge variant="outline">{payout.method.replace('_', ' ')}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{formatDateTime(payout.payoutDate)}</TableCell>
                      <TableCell>{getStatusBadge(payout.status, 'payout')}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          {payout.status === 'failed' && (
                            <Button size="sm" className="bg-success hover:bg-success/90">
                              Retry
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}