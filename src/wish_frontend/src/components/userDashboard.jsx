import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Dashboard/Home';
import Wallet from './wallet';
import CaseReportForm from './caseReportForm';
import CommunityHub from './communityHub';
import Campaigns from './DonationHub';
import Settings from './Dashboard/settings';
import Mode from './Dashboard/mode';
import Sidebar from './Dashboard/sidebar';
import Dashboard from './dashboard';
import { Link } from 'react-router-dom';


const UserDashboard = () => {

  return (
    <>
    <p>Empowering individuals and communities to address critical issues like mental health, abuse, and violence through secure, decentralized technology. Join us in creating a safer, more supportive world.</p>
          <Link to="/dashboard">
            <button className="cta-button">Get Started</button>
          </Link>
    </>
  );
};

export default UserDashboard;
