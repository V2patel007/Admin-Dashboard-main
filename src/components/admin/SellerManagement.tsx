import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Eye, 
  Search, 
  Store,
  Users,
  Package,
  DollarSign,
  Heart,
  Star,
  MapPin,
  Calendar,
  ShoppingBag
} from 'lucide-react';

// Mock API data structure
const mockSellersAPI = {
  sellers: [
    {
      id: 1,
      name: 'TechStore Inc.',
      email: 'contact@techstore.com',
      phone: '+1 (555) 111-2222',
      address: '789 Commerce St, San Francisco, CA 94102',
      storeName: 'Premium Tech Solutions',
      category: 'Electronics',
      joinedDate: '2023-06-15T10:30:00Z',
      status: 'active',
      verified: true,
      totalProducts: 45,
      totalSales: 15420.75,
      commission: 7.5,
      followers: 1250,
      rating: 4.8,
      avatar: 'TS'
    },
    {
      id: 2,
      name: 'EcoFashion Co.',
      email: 'hello@ecofashion.com',
      phone: '+1 (555) 333-4444',
      address: '456 Green Ave, Portland, OR 97201',
      storeName: 'Sustainable Style',
      category: 'Clothing',
      joinedDate: '2023-08-22T14:15:00Z',
      status: 'active',
      verified: true,
      totalProducts: 78,
      totalSales: 8950.50,
      commission: 6.5,
      followers: 890,
      rating: 4.6,
      avatar: 'EC'
    },
    {
      id: 3,
      name: 'HomeAuto Ltd.',
      email: 'support@homeauto.com',
      phone: '+1 (555) 555-6666',
      address: '321 Smart St, Austin, TX 78701',
      storeName: 'Smart Living Solutions',
      category: 'Home & Garden',
      joinedDate: '2023-09-10T09:45:00Z',
      status: 'pending',
      verified: false,
      totalProducts: 23,
      totalSales: 3420.25,
      commission: 8.0,
      followers: 245,
      rating: 4.2,
      avatar: 'HA'
    },
    {
      id: 4,
      name: 'Digital Arts Studio',
      email: 'info@digitalarts.com',
      phone: '+1 (555) 777-8888',
      address: '654 Creative Blvd, Los Angeles, CA 90028',
      storeName: 'Artistic Expressions',
      category: 'Art & Crafts',
      joinedDate: '2023-11-05T16:20:00Z',
      status: 'suspended',
      verified: true,
      totalProducts: 156,
      totalSales: 12340.00,
      commission: 5.5,
      followers: 2100,
      rating: 4.9,
      avatar: 'DA'
    }
  ],
  products: {
    1: [
      { id: 101, name: 'Wireless Headphones Pro', price: 299.99, stock: 15, status: 'active', sales: 45 },
      { id: 102, name: 'Smart Watch X1', price: 399.99, stock: 8, status: 'active', sales: 23 },
      { id: 103, name: 'Bluetooth Speaker', price: 149.99, stock: 32, status: 'active', sales: 67 }
    ],
    2: [
      { id: 201, name: 'Organic Cotton T-Shirt', price: 34.99, stock: 50, status: 'active', sales: 128 },
      { id: 202, name: 'Eco-Friendly Jeans', price: 89.99, stock: 25, status: 'active', sales: 34 },
      { id: 203, name: 'Sustainable Hoodie', price: 65.99, stock: 18, status: 'pending', sales: 12 }
    ],
    3: [
      { id: 301, name: 'Smart Home Hub', price: 149.99, stock: 12, status: 'active', sales: 15 },
      { id: 302, name: 'LED Smart Bulbs (4-pack)', price: 79.99, stock: 45, status: 'active', sales: 28 }
    ],
    4: [
      { id: 401, name: 'Digital Art Print - Abstract', price: 25.99, stock: 100, status: 'active', sales: 89 },
      { id: 402, name: 'Custom Portrait Commission', price: 199.99, stock: 5, status: 'active', sales: 12 },
      { id: 403, name: 'Handmade Ceramic Vase', price: 85.99, stock: 3, status: 'suspended', sales: 7 }
    ]
  },
  followers: {
    1: [
      { id: 1001, name: 'Alice Johnson', avatar: 'AJ', followedDate: '2024-01-15T10:30:00Z' },
      { id: 1002, name: 'Bob Smith', avatar: 'BS', followedDate: '2024-01-10T14:20:00Z' },
      { id: 1003, name: 'Carol Davis', avatar: 'CD', followedDate: '2024-01-05T09:15:00Z' }
    ],
    2: [
      { id: 2001, name: 'David Wilson', avatar: 'DW', followedDate: '2024-01-12T16:45:00Z' },
      { id: 2002, name: 'Eva Martinez', avatar: 'EM', followedDate: '2024-01-08T11:30:00Z' }
    ],
    3: [
      { id: 3001, name: 'Frank Garcia', avatar: 'FG', followedDate: '2024-01-14T13:20:00Z' }
    ],
    4: [
      { id: 4001, name: 'Grace Lee', avatar: 'GL', followedDate: '2024-01-11T10:15:00Z' },
      { id: 4002, name: 'Henry Brown', avatar: 'HB', followedDate: '2024-01-09T15:40:00Z' },
      { id: 4003, name: 'Iris Chen', avatar: 'IC', followedDate: '2024-01-07T12:25:00Z' }
    ]
  }
};

export function SellerManagement() {
  const [selectedSeller, setSelectedSeller] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { className: 'bg-success/10 text-success' },
      pending: { className: 'bg-warning/10 text-warning' },
      suspended: { className: 'bg-destructive/10 text-destructive' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    
    return (
      <Badge variant="outline" className={config.className}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const filteredSellers = mockSellersAPI.sellers.filter(seller => {
    const matchesSearch = seller.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.storeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || seller.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeSellers = mockSellersAPI.sellers.filter(seller => seller.status === 'active').length;
  const totalRevenue = mockSellersAPI.sellers.reduce((sum, seller) => sum + seller.totalSales, 0);
  const avgCommission = mockSellersAPI.sellers.reduce((sum, seller) => sum + seller.commission, 0) / mockSellersAPI.sellers.length;

  const SellerDetailsModal = ({ seller }: { seller: any }) => {
    const sellerProducts = mockSellersAPI.products[seller.id as keyof typeof mockSellersAPI.products] || [];
    const sellerFollowers = mockSellersAPI.followers[seller.id as keyof typeof mockSellersAPI.followers] || [];

    return (
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Seller Details - {seller.storeName}</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Seller Header */}
          <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">{seller.avatar}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">{seller.storeName}</h3>
              <p className="text-muted-foreground">{seller.name}</p>
              <div className="flex items-center space-x-2 mt-2">
                {getStatusBadge(seller.status)}
                {seller.verified && (
                  <Badge className="bg-primary/10 text-primary">
                    <Star className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="font-semibold">{seller.rating}</span>
              </div>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Heart className="w-3 h-3" />
                <span>{seller.followers} followers</span>
              </div>
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="products">Products ({sellerProducts.length})</TabsTrigger>
              <TabsTrigger value="followers">Followers ({sellerFollowers.length})</TabsTrigger>
              <TabsTrigger value="finance">Finance</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Contact Information */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Email:</span>
                      <span>{seller.email}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Phone:</span>
                      <span>{seller.phone}</span>
                    </div>
                    <div className="flex items-start justify-between text-sm">
                      <span className="text-muted-foreground">Address:</span>
                      <span className="text-right flex-1 ml-2">{seller.address}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Business Information */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Business Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Store Name:</span>
                      <span>{seller.storeName}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Category:</span>
                      <span>{seller.category}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Joined:</span>
                      <span>{formatDate(seller.joinedDate)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Commission:</span>
                      <span>{seller.commission}%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Statistics */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Performance Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{seller.totalProducts}</p>
                      <p className="text-xs text-muted-foreground">Total Products</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">${seller.totalSales.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">Total Sales</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{seller.followers}</p>
                      <p className="text-xs text-muted-foreground">Followers</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{seller.rating}</p>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="products" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Products Catalog</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Sales</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sellerProducts.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell className="font-medium">{product.name}</TableCell>
                          <TableCell>${product.price}</TableCell>
                          <TableCell>{product.stock}</TableCell>
                          <TableCell>{product.sales}</TableCell>
                          <TableCell>{getStatusBadge(product.status)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="followers" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Store Followers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {sellerFollowers.map((follower) => (
                      <div key={follower.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-foreground">
                              {follower.avatar}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{follower.name}</p>
                            <p className="text-sm text-muted-foreground">ID: {follower.id}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            Followed: {formatDate(follower.followedDate)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="finance" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">${seller.totalSales.toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">Total Sales</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">${(seller.totalSales * seller.commission / 100).toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">Commission Earned</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">${(seller.totalSales * (100 - seller.commission) / 100).toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">Seller Payout</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button variant="outline">Send Message</Button>
            <Button variant="outline">View Analytics</Button>
            {seller.status === 'active' ? (
              <Button variant="destructive">Suspend Seller</Button>
            ) : seller.status === 'pending' ? (
              <Button className="bg-success hover:bg-success/90">Approve Seller</Button>
            ) : (
              <Button className="bg-success hover:bg-success/90">Reactivate</Button>
            )}
          </div>
        </div>
      </DialogContent>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Seller Management</h1>
        <p className="text-muted-foreground">Manage and monitor seller accounts and their stores</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sellers</p>
                <p className="text-2xl font-bold text-foreground">{mockSellersAPI.sellers.length}</p>
              </div>
              <Store className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Sellers</p>
                <p className="text-2xl font-bold text-success">{activeSellers}</p>
              </div>
              <Store className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-foreground">${totalRevenue.toFixed(2)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Commission</p>
                <p className="text-2xl font-bold text-foreground">{avgCommission.toFixed(1)}%</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search sellers by name or store..."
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
      </div>

      {/* Sellers Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Store className="w-5 h-5 mr-2" />
            Sellers ({filteredSellers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Seller</TableHead>
                <TableHead>Store</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Followers</TableHead>
                <TableHead>Total Sales</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSellers.map((seller) => (
                <TableRow key={seller.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-foreground">
                          {seller.avatar}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{seller.name}</p>
                        <p className="text-sm text-muted-foreground">{seller.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{seller.storeName}</p>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span className="text-sm">{seller.rating}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{seller.category}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(seller.status)}</TableCell>
                  <TableCell>{seller.totalProducts}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Heart className="w-3 h-3 text-muted-foreground" />
                      <span>{seller.followers}</span>
                    </div>
                  </TableCell>
                  <TableCell>${seller.totalSales.toFixed(2)}</TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setSelectedSeller(seller)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                      </DialogTrigger>
                      {selectedSeller && <SellerDetailsModal seller={selectedSeller} />}
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}