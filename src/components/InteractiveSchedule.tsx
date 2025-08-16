import { Clock, Calendar, Users } from 'lucide-react';

const InteractiveSchedule = () => {
  const scheduleSlots = [
    {
      day: "Weekdays",
      times: [
        { time: "7:00 - 8:30 AM", available: true, students: 12 },
        { time: "11:00 - 12:30 PM", available: true, students: 8 },
        { time: "8:00 - 9:30 PM", available: false, students: 15 }
      ]
    },
    {
      day: "Weekends", 
      times: [
        { time: "Saturday 10:00 AM - 1:00 PM", available: true, students: 10 },
        { time: "Sunday 10:00 AM - 1:00 PM", available: true, students: 6 }
      ]
    }
  ];

  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="text-gradient">Perfect Schedule</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible timing options designed to fit your lifestyle. Join live interactive sessions that work with your schedule.
          </p>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {scheduleSlots.map((slot, index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-center space-x-3 mb-6">
                <Calendar className="text-primary" size={24} />
                <h3 className="text-2xl font-bold">{slot.day}</h3>
              </div>
              
              <div className="space-y-3">
                {slot.times.map((timeSlot, timeIndex) => (
                  <div
                    key={timeIndex}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                      timeSlot.available 
                        ? 'schedule-available hover:shadow-lg' 
                        : 'schedule-full'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Clock className={timeSlot.available ? 'text-green-600' : 'text-gray-400'} size={20} />
                        <span className="font-semibold text-lg">{timeSlot.time}</span>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Users size={16} className="text-gray-500" />
                          <span className="text-sm text-gray-500">{timeSlot.students}/15</span>
                        </div>
                        
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          timeSlot.available 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-500'
                        }`}>
                          {timeSlot.available ? 'Available' : 'Full'}
                        </div>
                      </div>
                    </div>
                    
                    {timeSlot.available && (
                      <div className="mt-4 pt-4 border-t border-green-200">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Click to select this slot</span>
                          <div className="w-full bg-green-200 rounded-full h-2 ml-4 max-w-[100px]">
                            <div 
                              className="bg-green-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${(timeSlot.students / 15) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Can't Find a Suitable Time?</h3>
            <p className="text-gray-600 mb-6">
              We're flexible! Let us know your preferred timing and we'll try to accommodate you in our next batch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-hero">Request Custom Schedule</button>
              <button className="btn-accent">Talk to Advisor</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveSchedule;