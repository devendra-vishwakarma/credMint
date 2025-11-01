import React from 'react'
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
    const [walletBalance,setWalletBalance]=React.useState(0);
    const [busList,setBusList]=React.useState([]);
    const [selectedBus, setSelectedBus] = React.useState(null);
    const [form, setForm] = React.useState({ busId: '', from: '', to: '', fare: '' });


    const navigate=useNavigate();
    React.useEffect(()=>{
        const userId=localStorage.getItem('userId');
        fetch(`http://localhost:8080/api/${userId}`).then(res=>res.json()).then(data=>setWalletBalance(data.walletBalance))
    },[]);

    React.useEffect(()=>{
        fetch('http://localhost:8080/buses').then(res=>res.json()).then(data=>setBusList(data))
    },[])

    const handleBookClick = (bus) => {
        setSelectedBus(bus);
        setForm({
            busId: bus.busId || '',
            from: bus.from || '',
            to: bus.to || '',
            fare: bus.fare || ''
        });
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    console.log(form);
    const handleSubmit = (e) => {
        e.preventDefault();
        const userId = localStorage.getItem('userId');
        const data = {
            busId: form.busId,
            amount: form.fare,
    };

    console.log(data);
        fetch(`http://localhost:8080/users/bookings/${userId}/`, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
                alert('Booking successful');
                setWalletBalance(data.walletBalance);
                setSelectedBus(null);
                setForm({ busId: '', from: '', to: '', fare: '' });
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('Booking failed');
            });    
    };

  return (
    <>
   <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">walletBalance</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">{walletBalance}</a>
        </li>
         <li className="nav-item" onClick={()=>{navigate("/booking-history")}}>
          <a className="nav-link active" aria-current="page" href="#"><strong>Booking History</strong></a>
        </li>
      </ul>
    </div>
  </div>
</nav>

<div>
    <ul className="list-group">
      {busList.length === 0 ? (
        <li className="list-group-item">No buses available</li>
      ) : (
        busList.map((bus, idx) => (
          <li className="list-group-item" key={bus.busId || idx}>
            {bus.from} → {bus.to} | Fare: {bus.fare} | Name: {bus.name}
            <button
              className="btn btn-primary btn-sm ms-2"
              onClick={() => handleBookClick(bus)}
              disabled={walletBalance <= 0}
            >
              Book
            </button>
          </li>
        ))
      )}
    </ul>
</div>

{selectedBus && (
  <div className="mt-4">
    <h4>Book Bus</h4>
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label>Bus ID</label>
        <input className="form-control" name="busId" value={form.busId} onChange={handleChange} readOnly />
      </div>
      <div className="mb-2">
        <label>From</label>
        <input className="form-control" name="from" value={form.from} onChange={handleChange} readOnly />
      </div>
      <div className="mb-2">
        <label>To</label>
        <input className="form-control" name="to" value={form.to} onChange={handleChange} readOnly />
      </div>
      <div className="mb-2">
        <label>Fare</label>
        <input className="form-control" name="fare" value={form.fare} onChange={handleChange} readOnly />
      </div>
      <button className="btn btn-success" type="submit">Confirm Booking</button>
    </form>
  </div>
)}
</>
  )
}

export default DashboardPage