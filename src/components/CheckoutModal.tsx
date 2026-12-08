import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { formatAmount } from '../data/products';
import { CartItem, CurrencyCode, OrderReceipt } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  promoCode: string;
  onOrderConfirmed: (receipt: OrderReceipt) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  promoCode,
  onOrderConfirmed,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Chennai');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi-card' | 'cod'>('upi-card');
  const [confirmedReceipt, setConfirmedReceipt] = useState<OrderReceipt | null>(null);

  if (!isOpen) return null;

  const subtotalInr = items.reduce(
    (sum, item) => sum + item.product.priceInr * item.quantity,
    0
  );
  const discountInr = promoCode === 'CHENNAI10' ? Math.round(subtotalInr * 0.1) : 0;
  const afterDiscountInr = Math.max(0, subtotalInr - discountInr);
  const shippingInr = afterDiscountInr >= 15000 || items.length === 0 ? 0 : 750;
  const totalInr = afterDiscountInr + shippingInr;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = `CS-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: OrderReceipt = {
      orderId: orderNumber,
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      items: [...items],
      subtotalInr,
      discountInr,
      shippingInr,
      totalInr,
      currency,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setConfirmedReceipt(receipt);
    onOrderConfirmed(receipt);
  };

  const handleClose = () => {
    setConfirmedReceipt(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF8F5] border border-[#E6E0D6] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 border-b border-[#E6E0D6] flex items-center justify-between bg-[#FFFFFF]">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Chennai Shoppers Atelier
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
              {confirmedReceipt ? `Order #${confirmedReceipt.orderId} Confirmed` : 'Client Checkout'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="w-10 h-10 flex items-center justify-center text-[#141413] hover:text-[#8C1D2D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedReceipt ? (
          <div className="p-6 sm:p-10 space-y-6">
            <div className="p-6 bg-[#FFFFFF] border border-[#E6E0D6]">
              <div className="flex items-center gap-3 text-[#8C1D2D]">
                <Check className="w-5 h-5" />
                <p className="text-xs uppercase tracking-[0.14em] font-semibold">
                  Preparing Atelier Shipment
                </p>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#141413] mt-2">
                Thank you, {confirmedReceipt.customerName}.
              </h3>
              <p className="mt-2 text-sm text-[#44403C]">
                Your confirmation and tracking details have been prepared for{' '}
                <strong className="text-[#141413]">{confirmedReceipt.email}</strong>. Our Nungambakkam studio team will confirm dispatch shortly.
              </p>

              <div className="mt-6 pt-6 border-t border-[#E6E0D6] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Delivery Destination
                  </p>
                  <p className="text-[#141413] leading-relaxed">
                    {confirmedReceipt.address}<br />
                    {confirmedReceipt.city} · {confirmedReceipt.postalCode}<br />
                    Phone: {confirmedReceipt.phone}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Payment & Total
                  </p>
                  <p className="text-[#141413]">
                    {confirmedReceipt.paymentMethod === 'cod'
                      ? 'Cash on Delivery (COD)'
                      : 'UPI / Card Payment'}
                  </p>
                  <p className="mt-1 font-semibold text-[#141413] tabular-nums">
                    Total: {formatAmount(confirmedReceipt.totalInr, confirmedReceipt.currency)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="px-7 py-3 bg-[#141413] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#8C1D2D] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Form Fields */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 border-b lg:border-b-0 lg:border-r border-[#E6E0D6]">
              <p className="text-xs uppercase tracking-[0.14em] font-medium text-[#141413]">
                01. Shipping & Verification Details
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#57534E] mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Sundaram"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#57534E] mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98400 12345"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#57534E] mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#57534E] mb-1.5">Street Address *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Boat Club Road, RA Puram"
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#57534E] mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#57534E] mb-1.5">Postal / PIN Code *</label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="600028"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D6CFC5] text-sm text-[#141413]"
                  />
                </div>
              </div>

              <div className="pt-3">
                <p className="text-xs uppercase tracking-[0.14em] font-medium text-[#141413] mb-3">
                  02. Payment Preference
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi-card')}
                    className={`p-3.5 text-left border text-sm cursor-pointer transition-colors ${
                      paymentMethod === 'upi-card'
                        ? 'border-[#141413] bg-[#FFFFFF] font-medium'
                        : 'border-[#D6CFC5] bg-[#F3EFE9] text-[#57534E]'
                    }`}
                  >
                    <p className="text-[#141413]">UPI / Cards / NetBanking</p>
                    <p className="text-xs text-[#57534E] mt-0.5">Instant confirmation</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3.5 text-left border text-sm cursor-pointer transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#141413] bg-[#FFFFFF] font-medium'
                        : 'border-[#D6CFC5] bg-[#F3EFE9] text-[#57534E]'
                    }`}
                  >
                    <p className="text-[#141413]">Cash on Delivery (COD)</p>
                    <p className="text-xs text-[#57534E] mt-0.5">Pay upon doorstep arrival</p>
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#F3EFE9] flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] font-medium text-[#141413] mb-4">
                  Order Summary
                </p>

                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {items.map((item, idx) => (
                    <div
                      key={`${item.product.id}-${idx}`}
                      className="flex justify-between gap-3 text-sm pb-3 border-b border-[#DED6CA]"
                    >
                      <div>
                        <p className="font-medium text-[#141413]">{item.product.name}</p>
                        <p className="text-xs text-[#57534E]">
                          {item.selectedSize} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="tabular-nums font-medium text-[#141413] shrink-0">
                        {formatAmount(item.product.priceInr * item.quantity, currency)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-2 text-sm text-[#44403C]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatAmount(subtotalInr, currency)}</span>
                  </div>
                  {discountInr > 0 && (
                    <div className="flex justify-between text-[#8C1D2D]">
                      <span>Privilege Code ({promoCode})</span>
                      <span className="tabular-nums">-{formatAmount(discountInr, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Express Shipping (Free over ₹15,000)</span>
                    <span className="tabular-nums">
                      {shippingInr === 0 ? 'Complimentary' : formatAmount(shippingInr, currency)}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#DED6CA] flex justify-between text-base font-semibold text-[#141413]">
                    <span>Total Due</span>
                    <span className="tabular-nums">{formatAmount(totalInr, currency)}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full py-3.5 bg-[#8C1D2D] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase hover:bg-[#701522] transition-colors cursor-pointer min-h-[44px]"
              >
                Place Atelier Order
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
