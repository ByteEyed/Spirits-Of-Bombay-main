import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { User, Store, Eye, EyeOff, Upload } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [customerData, setCustomerData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    aadhaar: '',
    pan: '',
    passport: '',
    drivingLicense: '',
    agreeTerms: false
  });

  const [vendorData, setVendorData] = useState({
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    licenseNumber: '',
    businessAddress: '',
    gstin: '',
    agreeTerms: false
  });

  const handleCustomerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomerData({ ...customerData, [name]: value });
  };

  const handleVendorChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setVendorData({ ...vendorData, [name]: value });
  };

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Customer registration:', customerData);
    // Handle customer registration
  };

  const handleVendorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Vendor registration:', vendorData);
    // Handle vendor registration
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <img 
              src="/lovable-uploads/6fc7d399-56bc-4a59-9040-2da4ceaeec20.png" 
              alt="Spirits of Bombay" 
              className="h-16 w-auto mx-auto mb-4"
            />
            <h1 className="text-3xl font-bold text-gradient mb-2">Join Spirits of Bombay</h1>
            <p className="text-muted-foreground">Create your account and start shopping</p>
          </div>

          <Card className="card-luxury">
            <Tabs defaultValue="customer" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="customer" className="flex items-center space-x-2">
                  <User size={16} />
                  <span>Customer</span>
                </TabsTrigger>
                <TabsTrigger value="vendor" className="flex items-center space-x-2">
                  <Store size={16} />
                  <span>Vendor</span>
                </TabsTrigger>
              </TabsList>

              {/* Customer Registration */}
              <TabsContent value="customer">
                <form onSubmit={handleCustomerSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={customerData.firstName}
                        onChange={handleCustomerChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={customerData.lastName}
                        onChange={handleCustomerChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={customerData.email}
                        onChange={handleCustomerChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={customerData.phone}
                        onChange={handleCustomerChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="password">Password *</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          value={customerData.password}
                          onChange={handleCustomerChange}
                          className="input-luxury pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={customerData.confirmPassword}
                        onChange={handleCustomerChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                  </div>

                  {/* Age Verification Section */}
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4 text-primary">Age Verification (21+ Required)</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="aadhaar">Aadhaar Number *</Label>
                        <Input
                          id="aadhaar"
                          name="aadhaar"
                          value={customerData.aadhaar}
                          onChange={handleCustomerChange}
                          className="input-luxury"
                          placeholder="1234 5678 9012"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="pan">PAN Card (Optional)</Label>
                          <Input
                            id="pan"
                            name="pan"
                            value={customerData.pan}
                            onChange={handleCustomerChange}
                            className="input-luxury"
                            placeholder="ABCDE1234F"
                          />
                        </div>
                        <div>
                          <Label htmlFor="passport">Passport (Optional)</Label>
                          <Input
                            id="passport"
                            name="passport"
                            value={customerData.passport}
                            onChange={handleCustomerChange}
                            className="input-luxury"
                            placeholder="A1234567"
                          />
                        </div>
                        <div>
                          <Label htmlFor="drivingLicense">Driving License (Optional)</Label>
                          <Input
                            id="drivingLicense"
                            name="drivingLicense"
                            value={customerData.drivingLicense}
                            onChange={handleCustomerChange}
                            className="input-luxury"
                            placeholder="DL1234567890"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="customerTerms"
                      checked={customerData.agreeTerms}
                      onCheckedChange={(checked) => 
                        setCustomerData({ ...customerData, agreeTerms: checked as boolean })
                      }
                    />
                    <Label htmlFor="customerTerms" className="text-sm">
                      I agree to the{' '}
                      <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                      {' '}and{' '}
                      <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                    </Label>
                  </div>

                  <Button type="submit" className="btn-luxury w-full" disabled={!customerData.agreeTerms}>
                    Create Customer Account
                  </Button>
                </form>
              </TabsContent>

              {/* Vendor Registration */}
              <TabsContent value="vendor">
                <form onSubmit={handleVendorSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="businessName">Business Name *</Label>
                      <Input
                        id="businessName"
                        name="businessName"
                        value={vendorData.businessName}
                        onChange={handleVendorChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="contactPerson">Contact Person *</Label>
                      <Input
                        id="contactPerson"
                        name="contactPerson"
                        value={vendorData.contactPerson}
                        onChange={handleVendorChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="vendorEmail">Business Email *</Label>
                      <Input
                        id="vendorEmail"
                        name="email"
                        type="email"
                        value={vendorData.email}
                        onChange={handleVendorChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="vendorPhone">Business Phone *</Label>
                      <Input
                        id="vendorPhone"
                        name="phone"
                        type="tel"
                        value={vendorData.phone}
                        onChange={handleVendorChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                  </div>

                  {/* License Verification */}
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4 text-primary">License Verification</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="licenseNumber">Liquor License Number *</Label>
                        <Input
                          id="licenseNumber"
                          name="licenseNumber"
                          value={vendorData.licenseNumber}
                          onChange={handleVendorChange}
                          className="input-luxury"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="gstin">GSTIN *</Label>
                        <Input
                          id="gstin"
                          name="gstin"
                          value={vendorData.gstin}
                          onChange={handleVendorChange}
                          className="input-luxury"
                          required
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <Label htmlFor="businessAddress">Business Address *</Label>
                      <Textarea
                        id="businessAddress"
                        name="businessAddress"
                        value={vendorData.businessAddress}
                        onChange={handleVendorChange}
                        className="input-luxury"
                        rows={3}
                        required
                      />
                    </div>

                    <div className="mt-4">
                      <Label>Upload License Documents</Label>
                      <div className="mt-2 border-2 border-dashed border-border rounded-lg p-6 text-center">
                        <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                        <p className="text-muted-foreground">
                          Drop your license documents here or{' '}
                          <button type="button" className="text-primary hover:underline">
                            browse files
                          </button>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="vendorPassword">Password *</Label>
                      <div className="relative">
                        <Input
                          id="vendorPassword"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          value={vendorData.password}
                          onChange={handleVendorChange}
                          className="input-luxury pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="vendorConfirmPassword">Confirm Password *</Label>
                      <Input
                        id="vendorConfirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={vendorData.confirmPassword}
                        onChange={handleVendorChange}
                        className="input-luxury"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vendorTerms"
                      checked={vendorData.agreeTerms}
                      onCheckedChange={(checked) => 
                        setVendorData({ ...vendorData, agreeTerms: checked as boolean })
                      }
                    />
                    <Label htmlFor="vendorTerms" className="text-sm">
                      I agree to the{' '}
                      <Link to="/terms" className="text-primary hover:underline">Vendor Terms</Link>
                      {' '}and{' '}
                      <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                    </Label>
                  </div>

                  <Button type="submit" className="btn-luxury w-full" disabled={!vendorData.agreeTerms}>
                    Submit Vendor Application
                  </Button>

                  <div className="bg-primary/10 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Note:</strong> Vendor applications are reviewed within 2-3 business days. 
                      You'll receive an email confirmation once your license is verified.
                    </p>
                  </div>
                </form>
              </TabsContent>
            </Tabs>
          </Card>

          <div className="text-center mt-6">
            <p className="text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Register;