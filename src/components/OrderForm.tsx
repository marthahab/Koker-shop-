import { useState } from 'react';


interface OrderFormData {
  name: string;
  phone: string;
  address: string;
}

function OrderForm() {
  const [formData, setFormData] = useState<OrderFormData>({
    name: '',
    phone: '',
    address: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="order-form">
      <h2>Place Your Order</h2>
      {submitted ? (
        <p className="success-msg">✅ Order placed! We will contact you at {formData?.phone}</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            type="text"
            name="address"
            placeholder="Delivery Address"
            value={formData.address}
            onChange={handleChange}
          />
          <button type="submit">Order Now</button>
        </form>
      )}
    </div>
  );
}

export default OrderForm;