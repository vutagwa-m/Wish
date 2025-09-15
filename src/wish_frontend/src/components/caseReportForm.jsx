import React, { useState, useEffect } from 'react';
import caseReportingActor from '../../../dfx/index';

const CaseReportForm = () => {
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [offenderPic, setOffenderPic] = useState(null);
  const [tokenBalance, setTokenBalance] = useState(0);

  useEffect(() => {
    const fetchTokenBalance = async () => {
      try {
        const balance = await caseReportingActor.getTokenBalance();
        setTokenBalance(balance);
      } catch (error) {
        console.error('Error fetching token balance:', error);
      }
    };

    fetchTokenBalance();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert date to milliseconds
    const dateMs = new Date(date).getTime();

    // Convert file to Blob if it exists
    let fileBlob = null;
    if (offenderPic) {
      fileBlob = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(new Uint8Array(reader.result));
        reader.onerror = reject;
        reader.readAsArrayBuffer(offenderPic);
      });
    }

    try {
      // Submit the case
      const result = await caseReportingActor.submitCase(location, dateMs, description, fileBlob);
      console.log('Result:', result);

      // Fetch updated token balance
      const newTokenBalance = await caseReportingActor.getTokenBalance();
      setTokenBalance(newTokenBalance);

      // Notify user
      alert(`Case submitted successfully! You have been awarded 156 tokens. New balance: ${newTokenBalance} Wish Coins.`);
    } catch (error) {
      console.error('Error submitting case:', error);
      alert('case failed to submit');
    }
  };

  return (
    <div className="form-container">
      <div className="header1">
        <span>Token Balance: {tokenBalance} Wish Coins</span>
      </div>
      <h2>Report a Case</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Location:
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
        </label>
        <label>
          Date:
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Description:
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label className="file-upload">
          Offender Picture (optional):
          <input type="file" onChange={(e) => setOffenderPic(e.target.files[0])} />
        </label>
        <button type="submit">Submit Case</button>
      </form>
    </div>
  );
};

export default CaseReportForm;
