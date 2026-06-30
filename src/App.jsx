import React from 'react'
import Card from './components/Card'

const App = () => {

  const jobOpenings = [  
  {
    brandLogo: "https://api.companyenrich.com/logo/google.com",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://api.companyenrich.com/logo/apple.com",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$82/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://api.companyenrich.com/logo/meta.com",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/iuJZo33qmZRr8eXOWg1gQvG33lNeiiUVx_YHAIHACmo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/dmVjdG9yc3RvY2su/Y29tL2kvNTAwcC8z/OS84Ny9hbWF6b24t/bG9nby1zbWlsZS1p/Y29uLXZlY3Rvci0z/NDI0Mzk4Ny5qcGc",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://api.companyenrich.com/logo/netflix.com",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "Cloud Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    companyName: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Azure DevOps Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://api.companyenrich.com/logo/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://api.companyenrich.com/logo/adobe.com",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "Java Full Stack Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://api.companyenrich.com/logo/oracle.com",
    companyName: "Oracle",
    datePosted: "6 days ago",
    post: "Java Spring Boot Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$68/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://api.companyenrich.com/logo/openai.com",
    companyName: "OpenAI",
    datePosted: "1 month ago",
    post: "Machine Learning Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Remote"
  }
];

  return (
    <div className='parent'>
      {jobOpenings.map(function(elem){
        return <Card company={elem.companyName} days={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} logo={elem.brandLogo}/>
      })}
    </div>
  )
}

export default App
