/**
 * WIN WIN WIRELESS — SEPARATE CUSTOMER TRACKING DATA FILE (customers.js)
 * =============================================================================
 * Linked directly in index.html (<script src="/customers.js"></script>).
 *
 * COMPLETE 9-STEP SHIPMENT STATUSES:
 *   01. Order Placed
 *   02. Payment Confirmed
 *   03. Order Processing
 *   04. Packed
 *   05. Shipment Booked
 *   06. Picked Up
 *   07. In Transit
 *   08. Out for Delivery
 *   09. Delivered
 *
 * HOW TO UPDATE:
 * - Add or edit `date` & `time` on each step inside `updates: [ ... ]`.
 * - Steps with a `date` show as completed/active; the latest dated step
 *   automatically becomes Current Status & Where It Is Now.
 * - Steps with `date: ''` stay visible below as upcoming steps until updated.
 */

window.CUSTOMERS = [
  {
    trackingId: '64467130195',
    customerName: 'Vijay',
    productName:
      'Duo (2), 17 Pro (1), 8 Pro (2), 18 Pro Max (2), 15 Pro Max (1), 17 Pro Max (2)',
    orderDate: '2026-11-15',
    originCity: 'One Deira Mall, Dubai, UAE',
    destinationCity: 'Coimbatore, India',
    deliveryAddress: 'Coimbatore, Tamil Nadu, India',
    estimatedDelivery: '2026-11-27',
     alert: {
      title: 'Alert: Paperwork in Progress',
      message:
        'Paper working is currently in progress for this shipment. Delivery will be completed once the paperwork is finalized.',
    },
    updates: [
      {
        date: '2026-11-15',
        time: '10:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Placed',
        notes: 'Customer purchases a product through the website.',
      },
      {
        date: '2026-11-15',
        time: '11:30',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Payment Confirmed',
        notes: 'Payment is verified (UPI, card, cash on delivery, etc.).',
      },
      {
        date: '2026-11-16',
        time: '09:45',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Processing',
        notes: 'Admin verifies the order, product, quantity and customer details.',
      },
      {
        date: '2026-11-16',
        time: '15:20',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Packed',
        notes: 'Product is checked, packed and prepared for shipping.',
      },
      {
        date: '2026-11-17',
        time: '12:00',
        location: 'Dubai, UAE',
        status: 'Shipment Booked',
        notes: 'Courier company is selected and shipment is booked.',
      },
      {
        date: '2026-11-18',
        time: '17:45',
        location: 'Dubai, UAE',
        status: 'Picked Up',
        notes: 'Courier collects the parcel.',
      },
      {
        date: '2026-11-22',
        time: '09:30',
        location: 'Bombay to Coimbatore, India',
        status: 'In Transit',
        notes: 'Parcel moves between courier hubs and destinations (Bombay to Coimbatore).',
      },
      {
        date: '2026-11-25',
        time: '09:00',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Out for Delivery',
        notes: 'Parcel is with the local delivery agent.',
      },
      {
        date: '',
        time: '',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Delivered',
        notes: 'Customer receives the product and delivery is confirmed.',
      },
    ],
  },
  {
    trackingId: '64467130196',
    customerName: 'RamShankar',
    productName:
      '15 Pro Max natural 2 esim',
    orderDate: '2026-11-30',
    originCity: 'One Deira Mall, Dubai, UAE',
    destinationCity: 'Coimbatore, India',
    deliveryAddress: 'Coimbatore, Tamil Nadu, India',
    estimatedDelivery: '2026-12-20',
    updates: [
      {
        date: '2026-11-30',
        time: '10:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Placed',
        notes: 'Customer purchases a product through the website.',
      },
      {
        date: '2026-11-30',
        time: '11:30',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Payment Confirmed',
        notes: 'Payment is verified (UPI, card, cash on delivery, etc.).',
      },
      {
        date: '2026-11-30',
        time: '12:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Processing',
        notes: 'Admin verifies the order, product, quantity and customer details.',
      },
      {
        date: '2026-12-02',
        time: '',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Packed',
        notes: 'Product is checked, packed and prepared for shipping.',
      },
      {
        date: '2026-12-03',
        time: '10:00',
        location: 'Dubai, UAE',
        status: 'Shipment Booked',
        notes: 'Courier company is selected and shipment is booked.',
      },
      {
        date: '2026-12-05',
        time: '11:00',
        location: 'Dubai, UAE',
        status: 'Picked Up',
        notes: 'Courier collects the parcel.',
      },
      {
        date: '',
        time: '',
        location: 'Bombay to Coimbatore, India',
        status: 'In Transit',
        notes: 'Parcel moves between courier hubs and destinations (Bombay to Coimbatore).',
      },
      {
        date: '',
        time: '',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Out for Delivery',
        notes: 'Parcel is with the local delivery agent.',
      },
      {
        date: '',
        time: '',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Delivered',
        notes: 'Customer receives the product and delivery is confirmed.',
      },
    ],
  },
 {
    trackingId: '64467130199',
    customerName: 'Dhanesh',
    productName:
      '18 Pro Max 512 GB',
    orderDate: '2026-11-27',
    originCity: 'One Deira Mall, Dubai, UAE',
    destinationCity: 'Coimbatore, India',
    deliveryAddress: 'Coimbatore, Tamil Nadu, India',
    estimatedDelivery: '2026-12-15',
    updates: [
      {
        date: '2026-11-27',
        time: '10:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Placed',
        notes: 'Customer purchases a product through the website.',
      },
      {
        date: '2026-11-27',
        time: '11:30',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Payment Confirmed',
        notes: 'Payment is verified (UPI, card, cash on delivery, etc.).',
      },
      {
        date: '2026-11-28',
        time: '12:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Processing',
        notes: 'Admin verifies the order, product, quantity and customer details.',
      },
      {
        date: '2026-11-29',
        time: '',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Packed',
        notes: 'Product is checked, packed and prepared for shipping.',
      },
      {
        date: '2026-12-01',
        time: '',
        location: 'Dubai, UAE',
        status: 'Shipment Booked',
        notes: 'Courier company is selected and shipment is booked.',
      },
      {
        date: '2026-12-02',
        time: '',
        location: 'Dubai, UAE',
        status: 'Picked Up',
        notes: 'Courier collects the parcel.',
      },
      {
        date: '2026-12-05',
        time: '11:00',
        location: 'Bombay to Coimbatore, India',
        status: 'In Transit',
        notes: 'Parcel moves between courier hubs and destinations (Bombay to Coimbatore).',
      },
      {
        date: '',
        time: '',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Out for Delivery',
        notes: 'Parcel is with the local delivery agent.',
      },
      {
        date: '',
        time: '',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Delivered',
        notes: 'Customer receives the product and delivery is confirmed.',
      },
    ],
  },
  
  {
    trackingId: '64467130200',
    customerName: 'Pranav Shyam',
    productName:
      '18 Duo 512 GB silver 1Pc',
    orderDate: '2026-10-24',
    originCity: 'One Deira Mall, Dubai, UAE',
    destinationCity: 'Coimbatore, India',
    deliveryAddress: 'Coimbatore, Tamil Nadu, India',
    estimatedDelivery: '2026-12-08',
    updates: [
      {
        date: '2026-10-24',
        time: '10:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Placed',
        notes: 'Customer purchases a product through the website.',
      },
      {
        date: '2026-10-24',
        time: '11:30',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Payment Confirmed',
        notes: 'Payment is verified (UPI, card, cash on delivery, etc.).',
      },
      {
        date: '2026-10-25',
        time: '12:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Processing',
        notes: 'Admin verifies the order, product, quantity and customer details.',
      },
      {
        date: '2026-10-28',
        time: '',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Packed',
        notes: 'Product is checked, packed and prepared for shipping.',
      },
      {
        date: '2026-10-31',
        time: '',
        location: 'Dubai, UAE',
        status: 'Shipment Booked',
        notes: 'Courier company is selected and shipment is booked.',
      },
      {
        date: '2026-11-05',
        time: '',
        location: 'Dubai, UAE',
        status: 'Picked Up',
        notes: 'Courier collects the parcel.',
      },
      {
        date: '2026-11-15',
        time: '11:00',
        location: 'Dubai To Bombay, India',
        status: 'In Transit',
        notes: 'Parcel moves between courier hubs to Bombay.',
      },
       {
        date: '2026-12-01',
        time: '11:00',
        location: 'Bombay, India',
        status: 'In Transit',
        notes: 'Parcel Reach on Bombay, Paerwork is in progress',
      },
       {
        date: '2026-12-04',
        time: '10:00',
        location: 'Bombay To Coimbatore, India',
        status: 'In Transit',
        notes: 'Parcel move from Bombay to Coimbatore',
      },
        
      {
        date: '',
        time: '',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Out for Delivery',
        notes: 'Parcel is with the local delivery agent.',
      },
      {
        date: '',
        time: '',
        location: 'Coimbatore, Tamil Nadu, India',
        status: 'Delivered',
        notes: 'Customer receives the product and delivery is confirmed.',
      },
    ],
  },
    {
    trackingId: '64467130201',
    customerName: 'Haneefa',
    productName:
      '18 Pro 3 burgundy ',
    orderDate: '2026-12-05',
    originCity: 'One Deira Mall, Dubai, UAE',
    destinationCity: 'Dindigul, India',
    deliveryAddress: 'JMS SARBATH COMPANY, 26/4 Natarsha Street,Begambur, Dindigul, Tamil Nadu, India',
    estimatedDelivery: '2026-12-25',
    updates: [
      {
        date: '2026-12-05',
        time: '10:00',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Placed',
        notes: 'Customer purchases a product through the website.',
      },
      {
        date: '',
        time: '',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Payment Confirmed',
        notes: 'Payment is verified (UPI, card, cash on delivery, etc.).',
      },
      {
        date: '',
        time: '',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Order Processing',
        notes: 'Admin verifies the order, product, quantity and customer details.',
      },
      {
        date: '',
        time: '',
        location: 'One Deira Mall, Dubai, UAE',
        status: 'Packed',
        notes: 'Product is checked, packed and prepared for shipping.',
      },
      {
        date: '',
        time: '',
        location: 'Dubai, UAE',
        status: 'Shipment Booked',
        notes: 'Courier company is selected and shipment is booked.',
      },
      {
        date: '',
        time: '',
        location: 'Dubai, UAE',
        status: 'Picked Up',
        notes: 'Courier collects the parcel.',
      },
      {
        date: '',
        time: '',
        location: 'Bombay to Coimbatore, India',
        status: 'In Transit',
        notes: 'Parcel moves between courier hubs and destinations (Bombay to Coimbatore).',
      },
      {
        date: '',
        time: '',
        location: 'Coimbatore to Dindigul, Tamil Nadu, India',
        status: 'Out for Delivery',
        notes: 'Parcel is with the local delivery agent.',
      },
      {
        date: '',
        time: '',
        location: 'Dindigul, Tamil Nadu, India',
        status: 'Delivered',
        notes: 'Customer receives the product and delivery is confirmed.',
      },
    ],
  },
];
