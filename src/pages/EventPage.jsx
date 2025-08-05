import { useState } from "react";
import { FiFilter, FiSearch } from 'react-icons/fi';
import FilterBar from "../components/FilterBar";
import EventCard from "../components/EventCard";

const mockEvents = [
  {
    id: "1",
    title: "Tech Conference 2025",
    date: "2025-09-15",
    category: "tech",
    location: "San Francisco",
    venue: "Convention Center",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87"
  },
  {
    id: "2",
    title: "Music Festival",
    date: "2025-08-20",
    category: "music",
    location: "New York",
    venue: "Central Park",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
  },
  {
    id: "3",
    title: "Art Exhibition",
    date: "2025-08-10",
    category: "art",
    location: "Los Angeles",
    venue: "Modern Art Gallery",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
  },
  {
    id: "4",
    title: "Food Festival",
    date: "2025-08-05",
    category: "food",
    location: "Chicago",
    venue: "Downtown Square",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
  },
  {
    id: "5",
    title: "Business Summit",
    date: "2025-09-20",
    category: "business",
    location: "Miami",
    venue: "Convention Center",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd"
  },
  {
    id: "6",
    title: "Sports Tournament",
    date: "2025-08-25",
    category: "sports",
    location: "Boston",
    venue: "Sports Arena",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211"
  }
];

export default function EventPage() {
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (filters) => {
    const filtered = mockEvents.filter((event) => {
      const matchesSearch = searchTerm === "" || 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = filters.category === "" || event.category === filters.category;
      const matchesDate = filters.date === "" || event.date === filters.date;
      const matchesLocation = filters.location === "" ||
        event.location.toLowerCase().includes(filters.location.toLowerCase());

      return matchesSearch && matchesCategory && matchesDate && matchesLocation;
    });
    setFilteredEvents(filtered);
  };

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    const filtered = mockEvents.filter((event) => {
      return term === "" || 
        event.title.toLowerCase().includes(term.toLowerCase()) ||
        event.location.toLowerCase().includes(term.toLowerCase()) ||
        event.category.toLowerCase().includes(term.toLowerCase());
    });
    setFilteredEvents(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Amazing Events</h1>
            <p className="text-xl text-blue-100 mb-8">Find your next favorite experience from thousands of events</p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search events, categories, or locations..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full p-4 pl-12 pr-16 text-gray-900 rounded-xl border-0 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/20 text-lg"
                />
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    showFilters 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FiFilter className="w-4 h-4" />
                  <span className="hidden sm:inline">Filters</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Advanced Filters */}
        {showFilters && (
          <div className="mb-8">
            <FilterBar onFilterChange={handleFilterChange} />
          </div>
        )}

        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {searchTerm ? `Search Results` : 'All Events'}
            </h2>
            <p className="text-gray-600">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>
          
          {/* Sort Options */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Date</option>
              <option>Popularity</option>
              <option>Name</option>
            </select>
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <svg className="w-24 h-24 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search terms or filters to find what you're looking for.</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setFilteredEvents(mockEvents);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Show All Events
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}