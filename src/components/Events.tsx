import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, ChevronDown, ChevronUp } from 'lucide-react';

const Events = () => {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null);

  const upcomingEvents = [
    {
      id: 1,
      title: 'AI Workshop Series',
      date: 'March 15, 2024',
      location: 'Tech Hub',
      attendees: 45,
      description: 'Deep dive into machine learning and AI fundamentals with hands-on projects.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'upcoming',
      detailedDescription:
        'Join us for an intensive 3-day workshop covering the fundamentals of artificial intelligence and machine learning. This hands-on experience will guide you through building your first AI models, understanding neural networks, and implementing real-world solutions.',
      additionalImages: [
        'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      agenda: ['Introduction to AI/ML', 'Building Neural Networks', 'Hands-on Projects', 'Q&A Session']
    },
    {
      id: 2,
      title: 'Cloud Computing Bootcamp',
      date: 'March 22, 2024',
      location: 'Virtual',
      attendees: 80,
      description: 'Learn Azure fundamentals and deploy your first cloud application.',
      image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'upcoming',
      detailedDescription:
        'Master the essentials of cloud computing with Microsoft Azure. This comprehensive bootcamp covers everything from basic cloud concepts to deploying scalable applications in the cloud.',
      additionalImages: [
        'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      agenda: ['Cloud Fundamentals', 'Azure Services Overview', 'Deployment Strategies', 'Best Practices']
    }
  ];

  const pastEvents = [
    {
      id: 3,
      title: 'Web Development Hackathon 2023',
      date: 'December 15, 2023',
      location: 'Main Campus',
      attendees: 120,
      description: '48-hour hackathon building innovative web solutions for social impact.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'past',
      detailedDescription:
        'Our biggest hackathon yet! Over 120 participants formed teams to build innovative web applications addressing real-world social challenges. The event featured mentorship from industry professionals and exciting prizes.',
      additionalImages: [
        'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      agenda: ['Team Formation', 'Ideation Phase', 'Development Sprint', 'Final Presentations'],
      winners: ['Team Alpha - Social Learning Platform', 'Team Beta - Environmental Tracker', 'Team Gamma - Community Helper'],
      video: 'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/MTC.ISIMM/videos/4058654724445932/'
    },
    {
      id: 4,
      title: 'Tech Talk: Future of Computing',
      date: 'November 20, 2023',
      location: 'Auditorium',
      attendees: 200,
      description: 'Industry leaders shared insights on emerging technologies and career paths.',
      image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'past',
      detailedDescription:
        'An inspiring evening with tech industry leaders discussing the future of computing, emerging technologies, and career opportunities in tech. Featured speakers from Microsoft, Google, and local startups.',
      additionalImages: [
        'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      agenda: ['Opening Keynote', 'Panel Discussion', 'Networking Session', 'Career Fair'],
      speakers: ['Sarah Johnson - Microsoft', 'David Chen - Google', 'Maria Rodriguez - Local Startup'],
      video:'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/MTC.ISIMM/videos/580581521662565?idorvanity=1343063900373895'
    },
    {
      id: 5,
      title: 'Mobile App Development Workshop',
      date: 'October 10, 2023',
      location: 'Lab 203',
      attendees: 35,
      description: 'Built cross-platform mobile apps using React Native and Flutter.',
      image: 'https://images.pexels.com/photos/4348403/pexels-photo-4348403.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'past',
      detailedDescription:
        'A hands-on workshop focused on mobile app development using modern frameworks. Participants learned to build cross-platform applications and deployed their first mobile apps.',
      additionalImages: [
        'https://images.pexels.com/photos/4348403/pexels-photo-4348403.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      agenda: ['React Native Basics', 'Flutter Introduction', 'App Development', 'Deployment'],
      projects: ['Weather App', 'Todo List', 'Social Media Clone']
    }
  ];

  const toggleExpand = (eventId: number) => {
    setExpandedEvent(expandedEvent === eventId ? null : eventId);
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Our Events
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Join us for exciting workshops, hackathons, and tech talks that will boost your skills and expand your network.
          </p>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8">Upcoming Events</h3>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <motion.div key={event.id} variants={cardVariants} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
                <div className="relative h-48">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">Upcoming</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>
                  <p className="text-gray-400 mb-4">{event.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar size={16} />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin size={16} />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Users size={16} />
                      <span>{event.attendees} attendees</span>
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium py-2 rounded-xl hover:shadow-lg transition-all duration-200">
                    Register Now
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Past Events */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}>
          <h3 className="text-2xl font-bold text-white mb-8">Past Events</h3>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
            {pastEvents.map((event) => (
              <motion.div key={event.id} variants={cardVariants} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                  <div className="lg:col-span-1">
                    <div className="relative h-48 lg:h-full min-h-[200px] rounded-xl overflow-hidden">
                      <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-medium">Past Event</div>
                    </div>
                  </div>

                  <div className="lg:col-span-2">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white">{event.title}</h3>
                      <motion.button onClick={() => toggleExpand(event.id)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors">
                        {expandedEvent === event.id ? <ChevronUp className="text-white" size={20} /> : <ChevronDown className="text-white" size={20} />}
                      </motion.button>
                    </div>

                    <p className="text-gray-400 mb-4">{event.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar size={16} />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPin size={16} />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Users size={16} />
                        <span>{event.attendees} attended</span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedEvent === event.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="border-t border-gray-700 pt-4 mt-4">
                          <p className="text-gray-300 mb-6">{event.detailedDescription}</p>

                          {/* Facebook iframe only for id 3 */}
                          {event.video && (
  <div className="mb-6">
    <h4 className="text-lg font-semibold text-white mb-3">Event Highlights</h4>
    <div className="w-full aspect-w-16 aspect-h-9 rounded-xl overflow-hidden">
      <iframe
        src={event.video}
        width="100%"
        height="100%"
        style={{ border: 'none', overflow: 'hidden' }}
        scrolling="no"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  </div>
)}



                          {/* Additional Images */}
                          <div className="mb-6">
                            <h4 className="text-lg font-semibold text-white mb-3">Event Photos</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {event.additionalImages.map((img, index) => (
                                <motion.div key={index} whileHover={{ scale: 1.05 }} className="relative h-24 rounded-lg overflow-hidden cursor-pointer">
                                  <img src={img} alt={`${event.title} photo ${index + 1}`} className="w-full h-full object-cover" />
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          {/* Agenda */}
                          <div className="mb-4">
                            <h4 className="text-lg font-semibold text-white mb-3">Agenda</h4>
                            <ul className="space-y-2">
                              {event.agenda.map((item, index) => (
                                <li key={index} className="flex items-center gap-2 text-gray-400">
                                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Winners */}
                          {event.winners && (
                            <div className="mb-4">
                              <h4 className="text-lg font-semibold text-white mb-3">Winners</h4>
                              <ul className="space-y-2">
                                {event.winners.map((winner, index) => (
                                  <li key={index} className="text-gray-400">🏆 {winner}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Speakers */}
                          {event.speakers && (
                            <div className="mb-4">
                              <h4 className="text-lg font-semibold text-white mb-3">Speakers</h4>
                              <ul className="space-y-2">
                                {event.speakers.map((speaker, index) => (
                                  <li key={index} className="text-gray-400">🎤 {speaker}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Projects */}
                          {event.projects && (
                            <div>
                              <h4 className="text-lg font-semibold text-white mb-3">Projects Built</h4>
                              <ul className="space-y-2">
                                {event.projects.map((project, index) => (
                                  <li key={index} className="text-gray-400">💻 {project}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Events;
