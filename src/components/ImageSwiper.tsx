import React from 'react';
import { motion } from 'framer-motion';

const ImageSwiper = () => {
  // Sample images - in real app, these would be actual club photos
  const images = [
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/497853668_1210398924430044_5355567764094800827_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=7aUr8iRaFkkQ7kNvwGq1kwH&_nc_oc=Adk7GC3NptRTFXxo0YFoItwfjeQryVSyoYGyjTsiMFWsRz-BWfw1pxIx9KYTFkUk20U&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=LXidUQgvz2-MZWyPXJBt5w&oh=00_AfYkHCfMBaSsb8wk1UKchilpQM8SeyaZqR6sZJjG5WgbPA&oe=68DED890',
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/498339383_1210398051096798_8601716979755691961_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=ZrwfgXExBfYQ7kNvwEQO_OH&_nc_oc=Adm0vHU6OQJIKTYQMTjCOf_f1OOyUOyanvlUX2RKfO3KjmBWyg9rgdaEMTnBOWR1UyE&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=Pz3K8ypEbsbwHTt4k1uhvQ&oh=00_Afbbu7KGXt4MMw_n4qVGbkJlyO7pdkzw4_eUte0Ghr3IvQ&oe=68DECA0E',
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/498607157_1210393834430553_8799936621517959800_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=fNyrFFizl_UQ7kNvwGU6Mjc&_nc_oc=AdmRRTbFAj9UOGIT30x62nNJM86UOy8JEnVbffA7jas1ktUEbAmvkC7Gubkz8kJQXdE&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=iOdI07lOZFrcO4MLNW136w&oh=00_AfYspSi8crY64uxdFDruST1r7mWAdp8bpklQlC_MQaEIPQ&oe=68DECC35',
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/498974737_1210402857762984_7872792312194080455_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=osaGPIt5lAUQ7kNvwHUZ7nl&_nc_oc=Adkfp_kIp3p6Ed7Dl_MgJL_HkgyF2-fxmgXY-YyYxZyS6Z0W_OpXjKsJQ1TFr_p7Fic&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=JZ8LTFyACWCsJSLWqkoYDQ&oh=00_Afa5lFVTC29P1PSOIoqt4yET1IkHA5FOW-loh6UdY1jFXA&oe=68DED4BC',
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/498175452_1210368414433095_3762596928619648603_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Kg4Dn6LDeY8Q7kNvwHC1inr&_nc_oc=AdlpxVI_M30dZqGLjZKhedLpbhY00X07UHv5u1SnorKCQHU0E2oUzXD8ZVf7INtWtH8&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=WqR78n3PccDy0pniG90Vsw&oh=00_Afa0CP8cam6sCvlWX6xl1vaYxw0oJBCnD8wc5RX666OiZw&oe=68DED7CA',
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/498639588_1210389947764275_5928518862377523979_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=wZD_i8fT3ksQ7kNvwHqMybF&_nc_oc=AdkqtMMOWAkPpIMdLGVYPYl3bEvqO9dXvXFZgepB35H5XGoe51a8Np5BhVleLqsC-5g&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=WYhMqXiEXfSCQmX8aOgtgA&oh=00_AfYa6-zbpZaN4uCgSWvYNFQFEdqfMLX2FOgqDrwwHVUHvQ&oe=68DEC913',
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/499545453_1210349031101700_9218749536807403005_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=egY0eqTeq5UQ7kNvwFs1zKb&_nc_oc=Adl5nD6ZzXf9dmdTTsghryJs29Qyc4KGHdtzGLcjRRgdIqv2bUhRGA9uSZo24kRGcy4&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=FL7R7mPKWg1Yg8pQAn7vHA&oh=00_AfaiKiaoXtNi0aV3BcIgQ6ogEPcWvjC4FuVJe2Zk5O0znA&oe=68DEC2AD',
    'https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/498201312_1210348864435050_2322641809714948685_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=EQp-93ZazYgQ7kNvwF4J9lw&_nc_oc=AdlxWMd3ZT3u8Cp7O39LoQ3PY2xUzid8Xrgnyt8HHfIdXBeZHUhoE1eylN2drl5Sx34&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=vgh9bWKlkSaq85u595565g&oh=00_AfYJ9LQxh_unw-rz5SzEear3zoP5jSb6D8tUAtZXfbtWsA&oe=68DEC41E',
  ];

  return (
    <section id="gallery" className="py-16 sm:py-24 overflow-hidden">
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
            Our Gallery
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Capturing moments of innovation, collaboration, and learning from our events and activities.
        </p>
      </motion.div>

      <div className="space-y-8">
        {/* Top Row - Scrolling Left */}
        <div className="relative">
          <motion.div
            animate={{
              x: [0, -1920]
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex gap-6"
          >
            {[...images, ...images, ...images].map((image, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="flex-shrink-0 w-64 h-40 sm:w-80 sm:h-48 relative group cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Club activity ${index + 1}`}
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                />
               
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Row - Scrolling Right */}
        <div className="relative">
          <motion.div
            animate={{
              x: [-1920, 0]
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex gap-6"
          >
            {[...images.slice().reverse(), ...images.slice().reverse(), ...images.slice().reverse()].map((image, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="flex-shrink-0 w-64 h-40 sm:w-80 sm:h-48 relative group cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Club activity ${index + 1}`}
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                />
               
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ImageSwiper;