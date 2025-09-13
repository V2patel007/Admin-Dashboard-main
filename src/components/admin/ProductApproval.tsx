import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Eye, 
  CheckCircle, 
  XCircle, 
  Search, 
  Filter,
  Clock,
  Package,
  Play,
  Image as ImageIcon
} from 'lucide-react';

const pendingProducts = [
  {
    id: 1,
    name: 'Wireless Gaming Headset Pro',
    seller: 'TechGear Solutions',
    category: 'Electronics',
    price: 199.99,
    images: 5,
    reels: 2,
    submittedAt: '2024-01-10T10:30:00Z',
    status: 'pending',
    description: 'Premium wireless gaming headset with 7.1 surround sound...'
  },
  {
    id: 2,
    name: 'Organic Cotton Baby Clothes Set',
    seller: 'EcoKids Fashion',
    category: 'Baby & Kids',
    price: 45.99,
    images: 8,
    reels: 1,
    submittedAt: '2024-01-10T09:15:00Z',
    status: 'pending',
    description: 'Soft organic cotton clothing set for newborns...'
  },
  {
    id: 3,
    name: 'Smart Home Security Camera',
    seller: 'SecureHome Tech',
    category: 'Electronics',
    price: 129.99,
    images: 6,
    reels: 3,
    submittedAt: '2024-01-10T08:45:00Z',
    status: 'pending',
    description: 'AI-powered security camera with night vision...'
  },
];

const approvedProducts = [
  {
    id: 4,
    name: 'Professional DSLR Camera',
    seller: 'PhotoPro Store',
    category: 'Electronics',
    price: 899.99,
    images: 10,
    reels: 4,
    submittedAt: '2024-01-09T14:20:00Z',
    status: 'approved',
    approvedAt: '2024-01-10T09:30:00Z',
    description: 'High-resolution DSLR camera for professional photography...'
  },
];

const rejectedProducts = [
  {
    id: 5,
    name: 'Generic Phone Case',
    seller: 'CheapTech Co',
    category: 'Electronics',
    price: 5.99,
    images: 2,
    reels: 0,
    submittedAt: '2024-01-09T16:00:00Z',
    status: 'rejected',
    rejectedAt: '2024-01-10T10:15:00Z',
    rejectionReason: 'Poor quality images and copyright infringement concerns.',
    description: 'Basic phone case for various models...'
  },
];

export function ProductApproval() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const handleApprove = (productId: number) => {
    // API call to approve product
    console.log('Approving product:', productId);
  };

  const handleReject = (productId: number, reason: string) => {
    // API call to reject product
    console.log('Rejecting product:', productId, 'Reason:', reason);
  };

  const ProductDetailsModal = ({ product }: { product: any }) => (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>{product.name}</DialogTitle>
      </DialogHeader>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Product Details</h3>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Seller:</span> {product.seller}</p>
              <p><span className="font-medium">Category:</span> {product.category}</p>
              <p><span className="font-medium">Price:</span> ${product.price}</p>
              <p><span className="font-medium">Submitted:</span> {formatDate(product.submittedAt)}</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Media Assets</h3>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-1 text-sm">
                <ImageIcon className="h-4 w-4" />
                <span>{product.images} images</span>
              </div>
              <div className="flex items-center space-x-1 text-sm">
                <Play className="h-4 w-4" />
                <span>{product.reels} reels</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-sm text-muted-foreground">{product.description}</p>
        </div>

        <div className="bg-muted/50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Product Images</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {Array.from({ length: product.images }).map((_, i) => (
              <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                <ImageIcon className="h-8 w-8 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        {product.reels > 0 && (
          <div className="bg-muted/50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Product Reels</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {Array.from({ length: product.reels }).map((_, i) => (
                <div key={i} className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <Play className="h-12 w-12 text-muted-foreground" />
                </div>
              ))}
            </div>
          </div>
        )}

        {product.status === 'pending' && (
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive">Reject</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Reject Product</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <Textarea
                    placeholder="Please provide a reason for rejection..."
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                  />
                  <div className="flex justify-end space-x-3">
                    <Button variant="outline">Cancel</Button>
                    <Button 
                      variant="destructive"
                      onClick={() => handleReject(product.id, rejectionReason)}
                    >
                      Reject Product
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button 
              className="bg-success hover:bg-success/90"
              onClick={() => handleApprove(product.id)}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve
            </Button>
          </div>
        )}
      </div>
    </DialogContent>
  );

  const ProductTable = ({ products, showActions = true }: { products: any[], showActions?: boolean }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Seller</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Media</TableHead>
          <TableHead>Submitted</TableHead>
          {showActions && <TableHead>Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id}>
            <TableCell>
              <div>
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-muted-foreground truncate max-w-xs">
                  {product.description}
                </p>
              </div>
            </TableCell>
            <TableCell>{product.seller}</TableCell>
            <TableCell>
              <Badge variant="outline">{product.category}</Badge>
            </TableCell>
            <TableCell>${product.price}</TableCell>
            <TableCell>
              <div className="flex space-x-2 text-xs">
                <span className="flex items-center">
                  <ImageIcon className="w-3 h-3 mr-1" />
                  {product.images}
                </span>
                <span className="flex items-center">
                  <Play className="w-3 h-3 mr-1" />
                  {product.reels}
                </span>
              </div>
            </TableCell>
            <TableCell className="text-sm">
              {formatDate(product.submittedAt)}
            </TableCell>
            {showActions && (
              <TableCell>
                <div className="flex space-x-1">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => setSelectedProduct(product)}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                    </DialogTrigger>
                    {selectedProduct && <ProductDetailsModal product={selectedProduct} />}
                  </Dialog>
                  {product.status === 'pending' && (
                    <>
                      <Button 
                        size="sm" 
                        className="bg-success hover:bg-success/90"
                        onClick={() => handleApprove(product.id)}
                      >
                        <CheckCircle className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleReject(product.id, 'Quick rejection')}
                      >
                        <XCircle className="w-3 h-3" />
                      </Button>
                    </>
                  )}
                </div>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Product Approval</h1>
        <p className="text-muted-foreground">Review and manage product submissions</p>
      </div>

      {/* Search and Filters */}
      <div className="flex space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Status Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold text-warning">{pendingProducts.length}</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved Today</p>
                <p className="text-2xl font-bold text-success">{approvedProducts.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rejected Today</p>
                <p className="text-2xl font-bold text-destructive">{rejectedProducts.length}</p>
              </div>
              <XCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product Tabs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="w-5 h-5 mr-2" />
            Product Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="pending">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pending" className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Pending ({pendingProducts.length})</span>
              </TabsTrigger>
              <TabsTrigger value="approved" className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Approved ({approvedProducts.length})</span>
              </TabsTrigger>
              <TabsTrigger value="rejected" className="flex items-center space-x-2">
                <XCircle className="w-4 h-4" />
                <span>Rejected ({rejectedProducts.length})</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="pending" className="mt-6">
              <ProductTable products={pendingProducts} />
            </TabsContent>
            <TabsContent value="approved" className="mt-6">
              <ProductTable products={approvedProducts} showActions={false} />
            </TabsContent>
            <TabsContent value="rejected" className="mt-6">
              <ProductTable products={rejectedProducts} showActions={false} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}