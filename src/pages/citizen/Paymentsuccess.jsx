import React, { useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { verifyPaymentAPI } from '../../services/allAPI';
import { toast } from 'react-toastify';

function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const navigate = useNavigate();

  useEffect(() => {
    // This logs to your browser console so you can see if the code is running
    console.log("PaymentSuccess component mounted. Session ID:", sessionId);
    
    if (sessionId) {
      confirmPayment();
    }
  }, [sessionId]);

  const confirmPayment = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await verifyPaymentAPI({ sessionId }, reqHeader);
      if (result.status === 200) {
        // Update local session
        const user = JSON.parse(sessionStorage.getItem("existingUser"));
        user.isPremium = true;
        sessionStorage.setItem("existingUser", JSON.stringify(user));
        toast.success("Payment Verified!");
      }
    } catch (err) {
      console.error("Verification error:", err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#F4F4F4' }}>
      <img src="https://www.lappymaker.com/images/greentick-unscreen.gif" alt="Success" style={{ width: '200px' }} />
      <h1 style={{ fontSize: '32px', marginTop: '20px' }}>Payment Successful!</h1>
      <p style={{ margin: '20px 0' }}>Your account is being upgraded to Premium.</p>
      <Link to="/citizen/dashboard">
        <button style={{ padding: '10px 20px', backgroundColor: '#0C0502', color: 'white', border: 'none', cursor: 'pointer' }}>
          Back to Dashboard
        </button>
      </Link>
    </div>
  );
}

export default PaymentSuccess;