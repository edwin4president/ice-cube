import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useKYC } from '../contexts/KYCContext';
import ICELogo from '../components/ICELogo';
import './KYC.css';

export default function KYC() {
  const { user } = useAuth();
  const { kyc, updateKyc, isComplete } = useKYC();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleChange = (field) => (e) => {
    updateKyc({ [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!isComplete()) {
      setError('Please fill in all required fields.');
      return;
    }
    navigate('/home');
  };

  return (
    <div className="kyc-page">
      <header className="kyc-header">
        <ICELogo size={48} />
        <div>
          <h1 className="ice-logo-text">I.C.E</h1>
          <p className="auth-subtitle">In Case of Emergency</p>
        </div>
      </header>
      <h2>Verification (KYC)</h2>
      <p className="kyc-intro">Complete your profile before requesting emergency help.</p>

      {isComplete() && (
        <p className="kyc-skip">
          <Link to="/home">Go to Home</Link> (profile already complete)
        </p>
      )}

      <form onSubmit={handleSubmit} className="kyc-form">
        <section>
          <h3>Personal</h3>
          <label><span>Full name *</span><input value={kyc.fullName} onChange={handleChange('fullName')} placeholder="Full legal name" required /></label>
          <label><span>Date of birth *</span><input type="date" value={kyc.dateOfBirth} onChange={handleChange('dateOfBirth')} required /></label>
          <label><span>Gender *</span>
            <select value={kyc.gender} onChange={handleChange('gender')} required>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label><span>Government ID *</span><input value={kyc.governmentId} onChange={handleChange('governmentId')} placeholder="ID number" required /></label>
          <label><span>Blood type *</span>
            <select value={kyc.bloodType} onChange={handleChange('bloodType')} required>
              <option value="">Select</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </label>
        </section>

        <section>
          <h3>Contact</h3>
          <label><span>Primary phone *</span><input type="tel" value={kyc.primaryPhone} onChange={handleChange('primaryPhone')} placeholder="+1234567890" required /></label>
          <label><span>Secondary phone *</span><input type="tel" value={kyc.secondaryPhone} onChange={handleChange('secondaryPhone')} placeholder="+1234567890" required /></label>
        </section>

        <section>
          <h3>Location</h3>
          <label><span>Address *</span><input value={kyc.address} onChange={handleChange('address')} placeholder="Street, city" required /></label>
          <label><span>Region *</span><input value={kyc.region} onChange={handleChange('region')} placeholder="Region or state" required /></label>
          <label><span>Nearest landmark *</span><input value={kyc.nearestLandmark} onChange={handleChange('nearestLandmark')} placeholder="e.g. Central Hospital" required /></label>
        </section>

        <section>
          <h3>Emergency contacts</h3>
          <label><span>Primary contact name *</span><input value={kyc.primaryContactName} onChange={handleChange('primaryContactName')} placeholder="Name" required /></label>
          <label><span>Primary contact phone *</span><input type="tel" value={kyc.primaryContactPhone} onChange={handleChange('primaryContactPhone')} placeholder="Phone" required /></label>
          <label><span>Secondary contact name *</span><input value={kyc.secondaryContactName} onChange={handleChange('secondaryContactName')} placeholder="Name" required /></label>
          <label><span>Secondary contact phone *</span><input type="tel" value={kyc.secondaryContactPhone} onChange={handleChange('secondaryContactPhone')} placeholder="Phone" required /></label>
        </section>

        <section>
          <h3>Medical</h3>
          <label><span>Allergies *</span><input value={kyc.allergies} onChange={handleChange('allergies')} placeholder="e.g. None, Penicillin" required /></label>
          <label><span>Health conditions *</span><input value={kyc.healthConditions} onChange={handleChange('healthConditions')} placeholder="e.g. None, Asthma" required /></label>
        </section>

        {error && <p className="auth-error">{error}</p>}
        <button type="submit" className="btn-primary-ice">Save & continue</button>
      </form>
    </div>
  );
}
