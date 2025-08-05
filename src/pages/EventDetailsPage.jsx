import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';

// Mock event data - in a real app, this would come from an API
const mockEventDetails = {
  "1": {
    id: "1",
    title: "Tech Conference 2025",
    date: "2025-09-15",
    time: "9:00 AM - 6:00 PM",
    category: "tech",
    location: "San Francisco",
    venue: "Convention Center",
    address: "747 Howard St, San Francisco, CA 94103",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
    description: "Join us for the most exciting tech conference of the year! Featuring keynote speakers from major tech companies, hands-on workshops, networking opportunities, and the latest innovations in technology. This full-day event will cover topics including AI, cloud computing, cybersecurity, and emerging technologies.",
    price: "$299",
    organizer: "Tech Events Inc.",
    attendees: 250,
    maxAttendees: 500
  },
  "2": {
    id: "2",
    title: "Music Festival",
    date: "2025-08-20",
    time: "2:00 PM - 11:00 PM",
    category: "music",
    location: "New York",
    venue: "Central Park",
    address: "Central Park, New York, NY 10024",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
    description: "Experience an unforgettable day of music in the heart of New York City. Featuring multiple stages with diverse musical acts ranging from indie rock to electronic dance music. Food trucks, craft beer gardens, and art installations will complete this immersive festival experience.",
    price: "$89",
    organizer: "NYC Music Events",
    attendees: 1250,
    maxAttendees: 2000
  },
  "3": {
    id: "3",
    title: "Art Exhibition",
    date: "2025-08-10",
    time: "10:00 AM - 8:00 PM",
    category: "art",
    location: "Los Angeles",
    venue: "Modern Art Gallery",
    address: "456 Art St, Los Angeles, CA 90013",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262",
    description: "Discover contemporary art from emerging and established artists. This curated exhibition showcases paintings, sculptures, and digital art pieces that explore themes of modern society, technology, and human connection. Meet the artists during our opening reception.",
    price: "$25",
    organizer: "Modern Art Collective",
    attendees: 180,
    maxAttendees: 300
  },
  "4": {
    id: "4",
    title: "Food Festival",
    date: "2025-08-05",
    time: "11:00 AM - 9:00 PM",
    category: "food",
    location: "Chicago",
    venue: "Downtown Square",
    address: "123 Downtown Square, Chicago, IL 60601",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    description: "Indulge in a culinary journey featuring the best local restaurants, food trucks, and artisanal vendors. Sample diverse cuisines from around the world, attend cooking demonstrations by renowned chefs, and enjoy live music while you dine. Perfect for food lovers of all ages!",
    price: "$45",
    organizer: "Chicago Food Events",
    attendees: 890,
    maxAttendees: 1500
  },
  "5": {
    id: "5",
    title: "Business Summit",
    date: "2025-09-20",
    time: "8:00 AM - 5:00 PM",
    category: "business",
    location: "Miami",
    venue: "Convention Center",
    address: "1901 Convention Center Dr, Miami Beach, FL 33139",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd",
    description: "Network with industry leaders and entrepreneurs at this premier business summit. Learn about the latest trends in business strategy, digital transformation, and leadership. Features keynote presentations, panel discussions, and networking sessions.",
    price: "$399",
    organizer: "Business Leaders Association",
    attendees: 320,
    maxAttendees: 500
  },
  "6": {
    id: "6",
    title: "Sports Tournament",
    date: "2025-08-25",
    time: "9:00 AM - 6:00 PM",
    category: "sports",
    location: "Boston",
    venue: "Sports Arena",
    address: "150 Causeway St, Boston, MA 02114",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
    description: "Join us for an exciting day of competitive sports featuring multiple tournaments and activities. Whether you're a participant or spectator, enjoy the thrill of competition in a fun and energetic atmosphere.",
    price: "$30",
    organizer: "Boston Sports League",
    attendees: 445,
    maxAttendees: 800
  }
};

export default function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isAttending, setIsAttending] = useState(false);
  
  const event = mockEventDetails[id];

  if (!event) {
    return (
      <div className="container mx-auto p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Event Not Found</h1>
          <p className="text-gray-600 mb-4">The event you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate('/events')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  const handleAttendClick = () => {
    setIsAttending(!isAttending);
  };

  return (
    <div className="container mx-auto p-4">
      <button 
        onClick={() => navigate('/events')}
        className="mb-6 text-blue-600 hover:text-blue-800 flex items-center"
      >
        ← Back to Events
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-64 md:h-80 object-cover"
        />
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{event.title}</h1>
              <p className="text-gray-600 text-lg">📍 {event.location}</p>
            </div>
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md">
              {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <span className="text-blue-600 text-xl">📋</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Event Details</h2>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm mb-6">
                <div className="space-y-4">
                  <div className="flex items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-blue-600 text-lg w-8 flex justify-center">📅</span>
                    <span className="text-gray-600 w-20 font-medium">Date:</span>
                    <span className="font-semibold text-gray-800">{event.date}</span>
                  </div>
                  <div className="flex items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-blue-600 text-lg w-8 flex justify-center">🕐</span>
                    <span className="text-gray-600 w-20 font-medium">Time:</span>
                    <span className="font-semibold text-gray-800">{event.time}</span>
                  </div>
                  <div className="flex items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-blue-600 text-lg w-8 flex justify-center">📍</span>
                    <span className="text-gray-600 w-20 font-medium">Venue:</span>
                    <span className="font-semibold text-gray-800">{event.venue}</span>
                  </div>
                  <div className="flex items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-blue-600 text-lg w-8 flex justify-center">🏠</span>
                    <span className="text-gray-600 w-20 font-medium">Address:</span>
                    <span className="font-semibold text-gray-800">{event.address}</span>
                  </div>
                  <div className="flex items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-green-600 text-lg w-8 flex justify-center">💰</span>
                    <span className="text-gray-600 w-20 font-medium">Price:</span>
                    <span className="font-semibold text-green-600 text-lg">{event.price}</span>
                  </div>
                  <div className="flex items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-purple-600 text-lg w-8 flex justify-center">👥</span>
                    <span className="text-gray-600 w-20 font-medium">Attendees:</span>
                    <span className="font-semibold text-gray-800">{event.attendees} / {event.maxAttendees}</span>
                  </div>
                  <div className="flex items-center py-2">
                    <span className="text-orange-600 text-lg w-8 flex justify-center">🏢</span>
                    <span className="text-gray-600 w-20 font-medium">Organizer:</span>
                    <span className="font-semibold text-gray-800">{event.organizer}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={handleAttendClick}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg ${
                    isAttending
                      ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white'
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
                  }`}
                >
                  {isAttending ? '✓ You\'re Attending!' : '🎫 Attend Event'}
                </button>
                
                {isAttending && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 text-sm text-center font-medium">
                      🎉 Great! You'll receive a confirmation email shortly.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">About This Event</h2>
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border-l-4 border-blue-500 mb-6">
                <p className="text-gray-700 leading-relaxed text-lg">{event.description}</p>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <span className="text-blue-600 text-xl">✨</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Event Highlights</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-3">•</span>
                    <span>Professional networking opportunities</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-3">•</span>
                    <span>Expert speakers and presentations</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-3">•</span>
                    <span>Interactive workshops and activities</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-3">•</span>
                    <span>Complimentary refreshments</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-3">•</span>
                    <span>Event swag and materials</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-3">•</span>
                    <span>Certificate of participation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
