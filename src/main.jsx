import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import Nav from '../src/components/Layout/Nav';
import Footer from '../src/components/Layout/Footer'
import IssueCard from '../src/components/issue/IssueCard' 
import IssueForm from '../src/components/issue/IssueForm'
import StatusBadge  from './components/issue/StatusBadge';
import UpVoteBuuton from './components/issue/UpvoteButton'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React>
    <>
  <Nav />
  <IssueCard />
  <IssueForm />
  <StatusBadge />
  <UpVoteButton />
  <Footer />
</>
  </React>
)
