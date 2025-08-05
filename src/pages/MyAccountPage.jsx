import React, { useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';

export default function MyAccountPage() {
  const [activeTab, setActiveTab] = useState('favorites');
  const { favoriteEvents, removeFromFavorites } = useFavorites();

  // Mock data for attended events (you can expand this later)
  const [attendedEvents] = useState([
    {
      id: "4",
      title: "Food Festival",
      date: "2025-08-05",
      location: "Chicago",
      venue: "Downtown Square",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
      status: "attended"
    }
  ]);

  const faqData = [
    {
      question: "How do I find events near me?",
      answer: "Use our search and filter features on the Events page. You can filter by location, category, and date to find events that match your interests."
    },
    {
      question: "How do I attend an event?",
      answer: "Click on any event card to view details, then click the 'Attend Event' button. You'll receive a confirmation and the event will be added to your attended events."
    },
    {
      question: "Can I save events for later?",
      answer: "Yes! Click the heart icon on any event card to add it to your favorites. You can view all your favorite events in the 'My Account' section."
    },
    {
      question: "Are the events free?",
      answer: "Event pricing varies. Each event shows its price on the event details page. Some events are free, while others may have ticket costs."
    },
    {
      question: "How do I get event updates?",
      answer: "When you attend an event, you'll receive email confirmations and updates. Make sure to provide a valid email address."
    },
    {
      question: "Can I cancel my attendance?",
      answer: "Yes, you can cancel your attendance by going to the event details page and clicking the attendance button again."
    },
    {
      question: "How do I contact event organizers?",
      answer: "Event organizer information is displayed on each event's details page. You can also contact us through our About page if you need assistance."
    },
    {
      question: "Is EventFinder available on mobile?",
      answer: "Yes! Our website is fully responsive and works great on mobile devices. Simply visit our website through your mobile browser."
    }
  ];

  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const handleRemoveFromFavorites = (eventId) => {
    removeFromFavorites(eventId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              My 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Dashboard</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Manage your events, favorites, and get help when you need it
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-2 inline-flex border border-gray-200">
            <button
              onClick={() => setActiveTab('favorites')}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'favorites'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span>Favorites</span>
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'events'
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
              <span>My Events</span>
            </button>
            <button
              onClick={() => setActiveTab('help')}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'help'
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Help & FAQ</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto">
          {/* Favorites Tab */}
          {activeTab === 'favorites' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Favorite Events</h2>
                <p className="text-xl text-gray-600">Events you've saved for later</p>
              </div>
              
              {favoriteEvents.length > 0 ? (
                <div className="grid gap-6">
                  {favoriteEvents.map((event) => (
                    <div key={event.id} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                          <div className="relative overflow-hidden rounded-xl">
                            <img 
                              src={event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"} 
                              alt={event.title}
                              className="w-20 h-20 object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                            <div className="flex items-center text-gray-600 mb-3">
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span className="font-medium">{event.date}</span>
                              <span className="mx-2">•</span>
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span>{event.venue || event.location}</span>
                            </div>
                            <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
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
                        </div>
                        <button
                          onClick={() => handleRemoveFromFavorites(event.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 p-3 rounded-xl transition-all duration-200"
                          title="Remove from favorites"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="bg-blue-50 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-8">
                    <svg className="w-16 h-16 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">No Favorites Yet</h3>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">Start exploring events and save the ones you love by clicking the heart icon!</p>
                  <a 
                    href="/events" 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-xl inline-flex items-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span>Browse Events</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {/* My Events Tab */}
          {activeTab === 'events' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Events You're Attending</h2>
                <p className="text-xl text-gray-600">Your event attendance history</p>
              </div>
              
              {attendedEvents.length > 0 ? (
                <div>
                  <div className="grid gap-6">
                    {attendedEvents.map((event) => (
                      <div key={event.id} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300">
                        <div className="flex items-center space-x-6">
                          <div className="relative overflow-hidden rounded-xl">
                            <img 
                              src={event.image} 
                              alt={event.title}
                              className="w-20 h-20 object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                            <div className="flex items-center text-gray-600 mb-3">
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span className="font-medium">{event.date}</span>
                              <span className="mx-2">•</span>
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span>{event.venue}, {event.location}</span>
                            </div>
                            <span className="inline-flex items-center px-3 py-1 text-sm font-semibold bg-green-100 text-green-800 rounded-full">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Attended
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-blue-900 mb-2">Event Reminders</h3>
                        <p className="text-blue-800 leading-relaxed">
                          You'll receive email confirmations and reminders for all events you're attending. 
                          Make sure to check your email before each event for any updates or important information!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="bg-green-50 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-8">
                    <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">No Events Yet</h3>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">You haven't attended any events yet. Start exploring and join some amazing experiences!</p>
                  <a 
                    href="/events" 
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-xl inline-flex items-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span>Find Events</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Help & FAQ Tab */}
          {activeTab === 'help' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Help & Frequently Asked Questions</h2>
                <p className="text-xl text-gray-600">Find answers to common questions</p>
              </div>

              {/* Quick Help Cards */}
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl border border-blue-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Finding Events</h3>
                  <p className="text-gray-700 text-center leading-relaxed">Use our search and filters to discover events by category, location, and date.</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Attending Events</h3>
                  <p className="text-gray-700 text-center leading-relaxed">Click any event to view details and use the attend button to register.</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border border-purple-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Saving Favorites</h3>
                  <p className="text-gray-700 text-center leading-relaxed">Save events you're interested in to view them later in your favorites.</p>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
                  <h3 className="text-2xl font-bold text-center">Frequently Asked Questions</h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {faqData.map((faq, index) => (
                    <div key={index} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                      <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full text-left flex justify-between items-center focus:outline-none"
                      >
                        <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                        <span className={`text-blue-600 transition-transform duration-200 ${openFAQ === index ? 'rotate-180' : ''}`}>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </button>
                      {openFAQ === index && (
                        <div className="mt-4 text-gray-700 leading-relaxed bg-blue-50 p-4 rounded-xl">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Support */}
              <div className="mt-12 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white rounded-2xl p-8 text-center shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Still Need Help?</h3>
                <p className="text-blue-100 mb-6 text-lg">Can't find what you're looking for? Our support team is here to help!</p>
                <a 
                  href="/about" 
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-200 inline-flex items-center space-x-2 transform hover:scale-105 hover:shadow-xl"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Contact Support</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
