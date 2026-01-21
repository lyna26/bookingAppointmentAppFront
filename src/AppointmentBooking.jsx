import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, Check, ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';
import './AppointmentBooking.css';
import RF from "./ReservationForm";

export default function AppointmentBooking() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const daysOfWeek = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

  const getDaysInMonth = (date) => {
      const yearAsInt = date.getFullYear();

      const monthAsInt = date.getMonth();

      const firstDayAsDate = new Date(yearAsInt, monthAsInt, 1);

      const lastDayAsDate = new Date(yearAsInt, monthAsInt + 1, 0);

      const daysInMonth = lastDayAsDate.getDate();

      const startingDayOfWeekAsInt = firstDayAsDate.getDay();

      const days = [];

      const prevMonthLastDayAsInt = new Date(yearAsInt, monthAsInt, 0).getDate();

      //adding days of last month to fill empty days before
      for (let i = startingDayOfWeekAsInt - 1; i >= 0; i--) {
        days.push({ day: prevMonthLastDayAsInt - i, isCurrentMonth: false, date: new Date(yearAsInt, monthAsInt - 1, prevMonthLastDayAsInt - i) });
      }

      for (let i = 1; i <= daysInMonth; i++) {
        days.push({ day: i, isCurrentMonth: true, date: new Date(yearAsInt, monthAsInt, i) });
      }
      const remainingDays = 42 - days.length;

      for (let i = 1; i <= remainingDays; i++) {
        days.push({ day: i, isCurrentMonth: false, date: new Date(yearAsInt, monthAsInt + 1, i) });
      }
      return days;
    };

 const changeMonth = (delta) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + delta, 1));
  };

   const formatSelectedDate = () => {
      if (!selectedDate) return '';
      const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
      return `${days[selectedDate.getDay()]} ${selectedDate.getDate()} ${monthNames[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
    };

  return (
    <div className="booking-container">
          <div className="calendar-column">
            <div className="calendar-card">
                <div className="calendar">
                    <div className="calendar-top">
                      <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
                      <div>
                        <button onClick={() => changeMonth(-1)} className="btn-nav"><ChevronLeft /></button>
                        <button onClick={() => changeMonth(1)} className="btn-nav"><ChevronRight /></button>
                      </div>
                    </div>
                    <div className="grid-7">
                        {daysOfWeek.map((d, i) => <div key={i}>{d}</div>)}

                        {getDaysInMonth(currentDate).map((dayInfo, i) => {
                                            const isSelected = selectedDate &&
                                                dayInfo.date.toDateString() === selectedDate.toDateString();
                                            return (
                                              <button
                                                key={i}
                                                onClick={() => setSelectedDate(dayInfo.date)}
                                                className={`day-btn ${isSelected ? 'selected' : ''}`}
                                              >
                                                {dayInfo.day}
                                              </button>
                                            );
                                          })}
                    </div>
                </div>
                <div className="services-section">
                        <div className="services-title">
                          <Heart size={18} color="#ec4899" />
                          <span>Services populaires</span>
                        </div>

                        <div className="service-item">
                          <div className="dot" style={{backgroundColor: '#f472b6'}}></div>
                          <span>Soin du visage</span>
                        </div>
                        <div className="service-item">
                          <div className="dot" style={{backgroundColor: '#fb7185'}}></div>
                          <span>Manucure & Pédicure</span>
                        </div>
                        <div className="service-item">
                          <div className="dot" style={{backgroundColor: '#c084fc'}}></div>
                          <span>Épilation</span>
                        </div>
                      </div>

            </div>
          </div>
           <div className="res-container">
                {/* En-tête avec dégradé */}
                <div className="res-header">
                  <div className="res-header-title">
                    <Calendar size={32} />
                    <h1>Réserver votre rendez-vous</h1>
                  </div>
                  {selectedDate && (
                                      <p className="text-pink-50 mt-2 flex items-center gap-2">
                                        <Sparkles className="w-4 h-4" />
                                        {formatSelectedDate()}
                                      </p>
                                    )}
                </div>
                <div className="res-content">
                              {!selectedDate ?
                                <div className="no-date-message">
                                  <Calendar size={64} color="#d1d5db" />
                                  <h3 style={{ marginBottom: '8px' }}>Sélectionnez une date dans le calendrier</h3>
                                  <p>Nous avons hâte de prendre soin de vous</p>
                                </div>
                               :
                                <RF selectedDate={selectedDate} />
                              }
                          </div>
            </div>

       </div>
  );
}