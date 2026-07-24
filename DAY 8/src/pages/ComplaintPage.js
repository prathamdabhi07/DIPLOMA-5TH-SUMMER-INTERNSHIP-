
import {useState,useEffect} from 'react';

export default function ComplaintPage(){
 const [complaints,setComplaints]=useState([]);
 const [text,setText]=useState('');

 useEffect(()=>{
   setComplaints(JSON.parse(localStorage.getItem('complaints')||'[]'));
 },[]);

 const addComplaint=()=>{
   if(!text) return;
   const data=[...complaints,{id:Date.now(),text,status:'Pending'}];
   setComplaints(data);
   localStorage.setItem('complaints',JSON.stringify(data));
   setText('');
 };

 const resolveComplaint=(id)=>{
   const data=complaints.map(c=>c.id===id?{...c,status:'Resolved'}:c);
   setComplaints(data);
   localStorage.setItem('complaints',JSON.stringify(data));
 };

 return(
  <div className="container">
   <h1>Complaint Management System</h1>
   <input value={text} onChange={e=>setText(e.target.value)} placeholder="Enter Complaint"/>
   <button onClick={addComplaint}>Submit Complaint</button>
   <ul>
   {complaints.map(c=>(
    <li key={c.id}>
      {c.text} - <b>{c.status}</b>
      <button onClick={()=>resolveComplaint(c.id)}>Resolve</button>
    </li>
   ))}
   </ul>
  </div>
 );
}
