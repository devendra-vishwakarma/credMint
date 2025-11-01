import React, { useEffect } from 'react'

const BookingHistory = () => {
    const [bookingList,setBookingList]=React.useState([]);


    useEffect(()=>{
        const userId=localStorage.getItem('userId');
        fetch(`http://localhost:8080/users/${userId}`).then(res=>res.json()).then(data=>setBookingList(data.bookings || []))
    },[])   


    console.log(bookingList);
  return (
    <>
    <div style={{color:"green",fontSize:"5rem",marginBottom:"2rem"}} className='text-center'>
        BOOKING HISTORY PAGE
    </div>
    <table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">bookingId</th>
      <th scope="col">busId</th>
      <th scope="col">amount</th>
      <th scope="col">status</th>
      <th scope="col">createdAt</th>
    </tr>
  </thead>

  {bookingList.length===0 && <div>No bookings found</div>}
  {bookingList.length>0 && bookingList.map((booking,idx)=>(
    <tbody class="table-group-divider" key={booking.bookingId || idx}>
    <tr>
      <th scope="row">{idx+1}</th>
      <td>{booking.bookingId}</td>
      <td>{booking.busId}</td>
      <td>{booking.amount}</td>
      <td>{booking.status}</td>
      <td>{booking.createdAt}</td>
    </tr>
    </tbody>
  ))}
</table>
    </>
  )
}

export default BookingHistory