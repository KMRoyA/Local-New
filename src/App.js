import React, { useState, useEffect } from 'react';
import './HotelBooking.css';

// Sample hotel data
const hotelData = [
  {
    id: 1,
    name: "Grand Plaza Hotel",
    location: "New York, NY",
    rating: 4.5,
    price: 299,
    image: "https://via.placeholder.com/300x200?text=Grand+Plaza+Hotel",
    amenities: ["WiFi", "Pool", "Gym", "Restaurant", "Spa"],
    description: "Luxury hotel in the heart of Manhattan with stunning city views."
  },
  {
    id: 2,
    name: "Ocean View Resort",
    location: "Miami, FL",
    rating: 4.8,
    price: 450,
    image: "https://via.placeholder.com/300x200?text=Ocean+View+Resort",
    amenities: ["Beach Access", "WiFi", "Pool", "Restaurant", "Bar"],
    description: "Beachfront resort with pristine ocean views and world-class amenities."
  },
  {
    id: 3,
    name: "Mountain Lodge",
    location: "Denver, CO",
    rating: 4.2,
    price: 189,
    image: "https://via.placeholder.com/300x200?text=Mountain+Lodge",
    amenities: ["WiFi", "Fireplace", "Hiking", "Restaurant"],
    description: "Cozy mountain retreat perfect for nature lovers and adventure seekers."
  },
  {
    id: 4,
    name: "Business Center Inn",
    location: "Chicago, IL",
    rating: 4.0,
    price: 229,
    image: "https://via.placeholder.com/300x200?text=Business+Center+Inn",
    amenities: ["WiFi", "Business Center", "Gym", "Restaurant"],
    description: "Modern business hotel with excellent conference facilities."
  }
];

function HotelCard({ hotel, onBook }) {
  return (
    <div className="hotel-card">
      <img src={hotel.image} alt={hotel.name} className="hotel-image" />
      <div className="hotel-info">
        <h3 className="hotel-name">{hotel.name}</h3>
        <p className="hotel-location">📍 {hotel.location}</p>
        <div className="hotel-rating">
          {'⭐'.repeat(Math.floor(hotel.rating))} {hotel.rating}/5
        </div>
        <p className="hotel-description">{hotel.description}</p>
        <div className="hotel-amenities">
          {hotel.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="amenity-tag">{amenity}</span>
          ))}
        </div>
        <div className="hotel-price">
          <span className="price">${hotel.price}</span> /night
        </div>
        <button 
          className="book-button"
          onClick={() => onBook(hotel)}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

function BookingForm({ hotel, onClose, onConfirm }) {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    rooms: 1,
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const [totalPrice, setTotalPrice] = useState(0);
  const [nights, setNights] = useState(0);

  useEffect(() => {
    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      const timeDiff = checkOut.getTime() - checkIn.getTime();
      const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
      
      if (daysDiff > 0) {
        setNights(daysDiff);
        setTotalPrice(daysDiff * hotel.price * formData.rooms);
      }
    }
  }, [formData.checkIn, formData.checkOut, formData.rooms, hotel.price]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const booking = {
      ...formData,
      hotel: hotel,
      nights: nights,
      totalPrice: totalPrice,
      bookingId: Date.now().toString()
    };
    onConfirm(booking);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="booking-overlay">
      <div className="booking-form">
        <div className="booking-header">
          <h2>Book {hotel.name}</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Check-in Date:</label>
              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleInputChange}
                min={today}
                required
              />
            </div>
            <div className="form-group">
              <label>Check-out Date:</label>
              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleInputChange}
                min={formData.checkIn || today}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Guests:</label>
              <select name="guests" value={formData.guests} onChange={handleInputChange}>
                {[1,2,3,4,5,6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Rooms:</label>
              <select name="rooms" value={formData.rooms} onChange={handleInputChange}>
                {[1,2,3,4].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Room' : 'Rooms'}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>First Name:</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name:</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          {nights > 0 && (
            <div className="booking-summary">
              <h3>Booking Summary</h3>
              <p>{nights} night{nights > 1 ? 's' : ''} × {formData.rooms} room{formData.rooms > 1 ? 's' : ''}</p>
              <p className="total-price">Total: ${totalPrice}</p>
            </div>
          )}

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="confirm-button" disabled={!nights || nights <= 0}>
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function BookingConfirmation({ booking, onClose }) {
  return (
    <div className="booking-overlay">
      <div className="booking-confirmation">
        <div className="confirmation-header">
          <h2>✅ Booking Confirmed!</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>
        
        <div className="confirmation-details">
          <h3>Booking Details</h3>
          <p><strong>Booking ID:</strong> {booking.bookingId}</p>
          <p><strong>Hotel:</strong> {booking.hotel.name}</p>
          <p><strong>Location:</strong> {booking.hotel.location}</p>
          <p><strong>Guest:</strong> {booking.firstName} {booking.lastName}</p>
          <p><strong>Check-in:</strong> {new Date(booking.checkIn).toLocaleDateString()}</p>
          <p><strong>Check-out:</strong> {new Date(booking.checkOut).toLocaleDateString()}</p>
          <p><strong>Duration:</strong> {booking.nights} night{booking.nights > 1 ? 's' : ''}</p>
          <p><strong>Guests:</strong> {booking.guests}</p>
          <p><strong>Rooms:</strong> {booking.rooms}</p>
          <p><strong>Total Amount:</strong> <span className="total-amount">${booking.totalPrice}</span></p>
        </div>

        <div className="confirmation-actions">
          <button onClick={onClose} className="done-button">Done</button>
        </div>
      </div>
    </div>
  );
}

function HotelBooking() {
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [filteredHotels, setFilteredHotels] = useState(hotelData);

  useEffect(() => {
    if (searchLocation) {
      const filtered = hotelData.filter(hotel =>
        hotel.location.toLowerCase().includes(searchLocation.toLowerCase()) ||
        hotel.name.toLowerCase().includes(searchLocation.toLowerCase())
      );
      setFilteredHotels(filtered);
    } else {
      setFilteredHotels(hotelData);
    }
  }, [searchLocation]);

  const handleBookHotel = (hotel) => {
    setSelectedHotel(hotel);
    setShowBookingForm(true);
  };

  const handleCloseBooking = () => {
    setShowBookingForm(false);
    setSelectedHotel(null);
  };

  const handleConfirmBooking = (booking) => {
    setCurrentBooking(booking);
    setShowBookingForm(false);
    setShowConfirmation(true);
    
    // Save booking to localStorage for persistence
    const savedBookings = JSON.parse(localStorage.getItem('hotelBookings') || '[]');
    savedBookings.push(booking);
    localStorage.setItem('hotelBookings', JSON.stringify(savedBookings));
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    setCurrentBooking(null);
  };

  return (
    <div className="hotel-booking">
      <div className="header">
        <h1>🏨 Hotel Booking System</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by location or hotel name..."
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="hotels-grid">
        {filteredHotels.length > 0 ? (
          filteredHotels.map(hotel => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onBook={handleBookHotel}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No hotels found matching your search.</p>
          </div>
        )}
      </div>

      {showBookingForm && selectedHotel && (
        <BookingForm
          hotel={selectedHotel}
          onClose={handleCloseBooking}
          onConfirm={handleConfirmBooking}
        />
      )}

      {showConfirmation && currentBooking && (
        <BookingConfirmation
          booking={currentBooking}
          onClose={handleCloseConfirmation}
        />
      )}
    </div>
  );
}

export default HotelBooking;