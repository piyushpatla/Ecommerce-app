const products = [
  {
    id: 1,
    name: "MacBook Pro",
    price: 125000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFjYm9vayUyMHByb3xlbnwwfHwwfHx8MA%3D%3D",
    description: "Powerful laptop for professionals."
  },
  {
    id: 2,
    name: "iPhone 17",
    price: 80000,
    image: "https://images.unsplash.com/photo-1757710436034-f1d7372ec1be?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aXBob25lJTIwMTd8ZW58MHx8MHx8fDA%3D",
    description: "Latest Apple smartphone."
  },
  {
    id: 3,
    name: "Sony Headphones",
    price: 12000,
    image: "https://images.unsplash.com/photo-1621208587196-0b2a7d2aeb03?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNvbnklMjBoZWFkcGhvbmV8ZW58MHx8MHx8fDA%3D",
    description: "Premium wireless headphones."
  },
  {
    id: 4,
    name: "Samsung Galaxy S26",
    price: 75000,
    image: "https://images.unsplash.com/photo-1709744722656-9b850470293f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Ftc3VuZyUyMHMyNnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Flagship Android smartphone."
  },
  {
    id: 5,
    name: "Apple Watch",
    price: 35000,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QXBwbGUlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D",
    description: "Smart watch with fitness tracking."
  },
  {
    id: 6,
    name: "Dell XPS Laptop",
    price: 95000,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RGVsbCUyMFhQUyUyMExhcHRvcHxlbnwwfHwwfHx8MA%3D%3D",
    description: "High-performance business laptop."
  },
  {
    id: 7,
    name: "Gaming Mouse",
    price: 2500,
    image: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8R2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D",
    description: "RGB gaming mouse."
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    price: 4500,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVjaGFuaWNhbCUyMGtleWJvYXJkfGVufDB8fDB8fHww",
    description: "Mechanical RGB keyboard."
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    price: 3000,
    image: "https://images.unsplash.com/photo-1529359744902-86b2ab9edaea?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Ymx1ZXRvb3RoJTIwc3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Portable wireless speaker."
  },
  {
  id: 10,
  name: "iPhone 15 Pro",
  price: 130000,
  image: "https://images.unsplash.com/photo-1736173155811-e8142fd553ee?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aXBob25lJTIwMTUlMjBwcm98ZW58MHx8MHx8fDA%3D",
  description: "Latest Apple smartphone"
},
{
  id: 11,
  name: "MacBook Pro M4",
  price: 180000,
  image: "https://images.unsplash.com/photo-1580522154071-c6ca47a859ad?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fE1hY2Jvb2slMjBtNCUyMHByb3xlbnwwfHwwfHx8MA%3D%3D",
  description: "Professional Apple laptop"
},
{
  id: 12,
  name: "Apple Watch Series 9",
  price: 45000,
  image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QXBwbGUlMjBXYXRjaCUyMFNlcmllcyUyMDl8ZW58MHx8MHx8fDA%3D",
  description: "Premium smartwatch"
},
{
  id: 13,
  name: "AirPods Pro",
  price: 25000,
  image: "https://images.unsplash.com/photo-1606741965326-cb990ae01bb2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QWlyUG9kcyUyMFByb3xlbnwwfHwwfHx8MA%3D%3D",
  description: "Wireless earbuds"
},

{
  id: 14,
  name: "Samsung Galaxy S24 Ultra",
  price: 125000,
  image: "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFNhbXN1bmclMjBHYWxheHklMjBTMjQlMjBVbHRyYXxlbnwwfHwwfHx8MA%3D%3D",
  description: "Flagship Android smartphone"
},
{
  id: 15,
  name: "Samsung Galaxy Tab S9",
  price: 70000,
  image: "https://images.unsplash.com/photo-1654852360809-ec0ef9966ed9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFNhbXN1bmclMjBHYWxheHklMjBUYWIlMjBTOXxlbnwwfHwwfHx8MA%3D%3D",
  description: "Premium Android tablet"
},
{
  id: 16,
  name: "Samsung Galaxy Watch",
  price: 30000,
  image: "https://images.unsplash.com/photo-1691439378545-dd6b35ff2f7b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U2Ftc3VuZyUyMEdhbGF4eSUyMFdhdGNofGVufDB8fDB8fHww",
  description: "Fitness smartwatch"
},

{
  id: 17,
  name: "Sony WH-1000XM5",
  price: 30000,
  image: "https://images.unsplash.com/photo-1612858249816-5a91a9fb9886?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8U29ueSUyMFdILTEwMDBYTTV8ZW58MHx8MHx8fDA%3D",
  description: "Noise cancelling headphones"
},
{
  id: 18,
  name: "PlayStation 5",
  price: 55000,
  image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGxheVN0YXRpb24lMjA1J3xlbnwwfHwwfHx8MA%3D%3D",
  description: "Next-gen gaming console"
},
{
  id: 19,
  name: "Sony Bluetooth Speaker",
  price: 8000,
  image: "https://images.unsplash.com/photo-1651570745243-f70ee3ae9111?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U29ueSUyMEJsdWV0b290aCUyMFNwZWFrZXJ8ZW58MHx8MHx8fDA%3D",
  description: "Portable speaker"
},

{
  id: 20,
  name: "Dell XPS 15",
  price: 140000,
  image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RGVsbCUyMFhQUyUyMDE1fGVufDB8fDB8fHww",
  description: "Premium Dell laptop"
},
{
  id: 21,
  name: "Dell Inspiron 15",
  price: 65000,
  image: "https://images.unsplash.com/photo-1593642633279-1796119d5482?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  description: "Business laptop"
},
{
  id: 22,
  name: "Dell Gaming Laptop",
  price: 95000,
  image: "https://images.unsplash.com/photo-1593642702909-dec73df255d7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8RGVsbCUyMEdhbWluZyUyMExhcHRvcHxlbnwwfHwwfHx8MA%3D%3D",
  description: "Gaming performance laptop"
},

{
  id: 23,
  name: "HP Pavilion",
  price: 70000,
  image: "https://images.unsplash.com/photo-1663354027456-ce6a7e07d212?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEhQJTIwUGF2aWxpb258ZW58MHx8MHx8fDA%3D",
  description: "Everyday laptop"
},
{
  id: 24,
  name: "HP Omen Gaming Laptop",
  price: 120000,
  image: "https://images.unsplash.com/photo-1583223667854-e0e05b1ad4f3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SFAlMjBPbWVuJTIwR2FtaW5nJTIwTGFwdG9wfGVufDB8fDB8fHww",
  description: "Gaming powerhouse"
},
{
  id: 25,
  name: "HP Monitor",
  price: 18000,
  image: "https://images.unsplash.com/photo-1612814824743-c760091da7f6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8SFAlMjBNb25pdG9yfGVufDB8fDB8fHww",
  description: "Full HD monitor"
}
];

export default products;