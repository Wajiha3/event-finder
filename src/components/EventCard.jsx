import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export default function EventCard({ event }) {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();
  const isEventFavorite = isFavorite(event.id);

  const handleViewDetails = () => {
    navigate(`/events/${event.id}`);
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation(); // Prevent navigation when clicking heart
    toggleFavorite(event);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300 group relative">
      {/* Favorite Heart Icon */}
      <button
        onClick={handleToggleFavorite}
        className={`absolute top-4 right-4 z-10 p-2 rounded-full transition-all duration-300 ${
          isEventFavorite 
            ? 'bg-red-500 text-white shadow-lg scale-110 hover:bg-red-600' 
            : 'bg-white/90 backdrop-blur-sm text-gray-400 hover:text-red-500 hover:bg-white shadow-md hover:scale-105'
        }`}
        title={isEventFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <svg 
          className="w-5 h-5" 
          fill={isEventFavorite ? 'currentColor' : 'none'} 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
          />
        </svg>
      </button>

      <div className="relative overflow-hidden">
        <img 
          src={event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"} 
          alt={event.title}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-6">{/* Category Badge */}
        <div className="flex items-start justify-between mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            event.category === 'Music' ? 'bg-purple-100 text-purple-700' :
            event.category === 'Art' ? 'bg-pink-100 text-pink-700' :
            event.category === 'Food' ? 'bg-orange-100 text-orange-700' :
            event.category === 'Sports' ? 'bg-green-100 text-green-700' :
            event.category === 'Business' ? 'bg-blue-100 text-blue-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {event.category}
          </span>
        </div>

        <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          {event.title}
        </h3>
        
        <div className="flex items-center text-gray-600 text-sm mb-4 space-y-1">
          <div className="flex items-center mr-4">
            <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-medium">{event.date}</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-medium">{event.venue || event.location}</span>
          </div>
        </div>
        
        <button 
          onClick={handleViewDetails}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          View Details
        </button>
      </div>
    </div>
  );
}