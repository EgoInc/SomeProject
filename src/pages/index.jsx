import Layout from "./Layout.jsx";

import Landing from "./Landing";

import DonorRegistration from "./DonorRegistration";

import ThankYou from "./ThankYou";

import DonorDashboard from "./DonorDashboard";

import FundDetail from "./FundDetail";

import DonateAmount from "./DonateAmount";

import DonationConfirmation from "./DonationConfirmation";

import ThankYouWaiting from "./ThankYouWaiting";

import ThankYouVideo from "./ThankYouVideo";

import SendMessage from "./SendMessage";

import FundRegistration from "./FundRegistration";

import FundDashboard from "./FundDashboard";

import FundRegistrationThankYou from "./FundRegistrationThankYou";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Landing: Landing,
    
    DonorRegistration: DonorRegistration,
    
    ThankYou: ThankYou,
    
    DonorDashboard: DonorDashboard,
    
    FundDetail: FundDetail,
    
    DonateAmount: DonateAmount,
    
    DonationConfirmation: DonationConfirmation,
    
    ThankYouWaiting: ThankYouWaiting,
    
    ThankYouVideo: ThankYouVideo,
    
    SendMessage: SendMessage,
    
    FundRegistration: FundRegistration,
    
    FundDashboard: FundDashboard,
    
    FundRegistrationThankYou: FundRegistrationThankYou,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Landing />} />
                
                
                <Route path="/Landing" element={<Landing />} />
                
                <Route path="/DonorRegistration" element={<DonorRegistration />} />
                
                <Route path="/ThankYou" element={<ThankYou />} />
                
                <Route path="/DonorDashboard" element={<DonorDashboard />} />
                
                <Route path="/FundDetail" element={<FundDetail />} />
                
                <Route path="/DonateAmount" element={<DonateAmount />} />
                
                <Route path="/DonationConfirmation" element={<DonationConfirmation />} />
                
                <Route path="/ThankYouWaiting" element={<ThankYouWaiting />} />
                
                <Route path="/ThankYouVideo" element={<ThankYouVideo />} />
                
                <Route path="/SendMessage" element={<SendMessage />} />
                
                <Route path="/FundRegistration" element={<FundRegistration />} />
                
                <Route path="/FundDashboard" element={<FundDashboard />} />
                
                <Route path="/FundRegistrationThankYou" element={<FundRegistrationThankYou />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}