import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-bold"
            >
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                About Our
              </span>
              <br />
              <span className="text-white">Community</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-lg text-gray-300 leading-relaxed"
            >
              We are a passionate community of students dedicated to exploring the latest in
              technology, fostering innovation, and building tomorrow&apos;s digital solutions
              together. Our club serves as a bridge between academic learning and real-world
              application.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-lg text-gray-300 leading-relaxed"
            >
              Through workshops, hackathons, and collaborative projects, we empower students to
              develop cutting-edge skills in cloud computing, artificial intelligence, web
              development, and emerging technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-4"
            >
              {['Web Development','Competitive Programming'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 border border-blue-400/30 rounded-full text-blue-300 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image with SVG Divider */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* SVG Divider */}
            <div className="absolute -left-8 top-0 bottom-0 w-16 hidden lg:block">
              <svg
                viewBox="0 0 100 400"
                className="w-full h-full text-blue-400/30"
                preserveAspectRatio="none"
              >
                <path
                  d="M20,0 Q80,100 20,200 Q80,300 20,400"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  className="animate-pulse"
                />
                <circle cx="20" cy="100" r="3" fill="currentColor" className="animate-pulse" />
                <circle cx="80" cy="200" r="3" fill="currentColor" className="animate-pulse" />
                <circle cx="20" cy="300" r="3" fill="currentColor" className="animate-pulse" />
              </svg>
            </div>

            {/* Main Image */}
            <div className="relative w-full h-full">
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-2xl"
              >
                <img
                  src="https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/497853668_1210398924430044_5355567764094800827_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=7aUr8iRaFkkQ7kNvwGq1kwH&_nc_oc=Adk7GC3NptRTFXxo0YFoItwfjeQryVSyoYGyjTsiMFWsRz-BWfw1pxIx9KYTFkUk20U&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=LXidUQgvz2-MZWyPXJBt5w&oh=00_AfYkHCfMBaSsb8wk1UKchilpQM8SeyaZqR6sZJjG5WgbPA&oe=68DED890"
                  alt="Microsoft Tech Club Team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
              </motion.div>

             

              
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
