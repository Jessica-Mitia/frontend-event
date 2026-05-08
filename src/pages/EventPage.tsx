import React, { useState, useEffect } from 'react';
import { mockEvent, mockRooms, Session } from '../lib/mock-data';
import { Clock, Users, Heart, ArrowRight, PlayCircle, Filter } from 'lucide-react';
import { Button, Badge } from '@blinkdotnew/ui';
import { Link } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils'; // Assuming cn utility is available

// Helper to convert HH:mm to grid row (assuming 15min increments, starting at 08:00)
const START_HOUR = 8;
const ROW_HEIGHT_MIN = 15; // 15 minutes per row

const timeToGridRow = (timeStr: string) => {
  const [h, m] = timeStr.split(':').map(Number);
  const totalMinutes = (h - START_HOUR) * 60 + m;
  return Math.floor(totalMinutes / ROW_HEIGHT_MIN) + 1;
};

export function EventPage() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 30000);
    const saved = localStorage.getItem('es-favorites');
    if (saved) setFavorites(JSON.parse(saved));
    return () => clearInterval(timer);
  }, []);

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id) 
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(next);
    localStorage.setItem('es-favorites', JSON.stringify(next));
  };

  const isLive = (session: Session) => {
    const [startH, startM] = session.startTime.split(':').map(Number);
    const [endH, endM] = session.endTime.split(':').map(Number);
    
    const nowH = currentTime.getHours();
    const nowM = currentTime.getMinutes();
    
    const nowTotal = nowH * 60 + nowM;
    const startTotal = startH * 60 + startM;
    const endTotal = endH * 60 + endM;
    
    return nowTotal >= startTotal && nowTotal <= endTotal;
  };

  const rooms = selectedRoom 
    ? mockRooms.filter(r => r.id === selectedRoom)
    : mockRooms;

  // Time labels for the Y axis
  const timeLabels = Array.from({ length: 13 }, (_, i) => {
    const hour = START_HOUR + i;
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const getCurrentTimePosition = () => {
    const h = currentTime.getHours();
    const m = currentTime.getMinutes();
    if (h < START_HOUR || h > START_HOUR + 12) return null;
    const totalMinutes = (h - START_HOUR) * 60 + m;
    return (totalMinutes / ROW_HEIGHT_MIN); // 1rem per 15min
  };

  return (
    <div className="py-12 px-4 lg:px-8 max-w-[1600px] mx-auto flex flex-col gap-8 h-[calc(100vh-8rem)]">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 shrink-0">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">{mockEvent.title}</h1>
          <p className="text-muted-foreground">{mockEvent.startDate} — {mockEvent.location}</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={selectedRoom === null ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setSelectedRoom(null)}
          >
            Vue Globale
          </Button>
          {mockRooms.map(room => (
            <Button 
              key={room.id}
              variant={selectedRoom === room.id ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setSelectedRoom(room.id)}
            >
              {room.name}
            </Button>
          ))}
        </div>
      </header>

      {/* Calendar Container */}
      <div className="flex-1 overflow-hidden border rounded-3xl bg-card shadow-xl flex flex-col">
        {/* Rooms Header */}
        <div className="flex border-b bg-muted/30 shrink-0">
          <div className="w-20 border-r shrink-0" />
          {rooms.map(room => (
            <div key={room.id} className="flex-1 py-4 text-center font-bold text-sm border-r last:border-r-0">
              {room.name}
            </div>
          ))}
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto relative custom-scrollbar">
          <div className="flex min-h-[1200px] relative">
            {/* Time Column */}
            <div className="w-20 border-r bg-muted/10 shrink-0">
              {timeLabels.map((time, i) => (
                <div 
                  key={time} 
                  className="h-16 border-b last:border-b-0 text-[10px] text-muted-foreground font-mono flex items-start justify-center pt-2"
                  style={{ height: `${(60 / ROW_HEIGHT_MIN) * 1}rem` }} // 1rem per 15min = 4rem per hour
                >
                  {time}
                </div>
              ))}
            </div>

            {/* Grid Columns */}
            <div className="flex-1 flex relative">
              {/* Horizontal Lines */}
              <div className="absolute inset-0 pointer-events-none">
                {timeLabels.map((_, i) => (
                  <div 
                    key={i} 
                    className="border-b w-full" 
                    style={{ height: `${(60 / ROW_HEIGHT_MIN) * 1}rem` }} 
                  />
                ))}
              </div>

              {/* Vertical Lines */}
              {rooms.map((_, i) => (
                <div key={i} className="flex-1 border-r last:border-r-0 pointer-events-none" />
              ))}

              {/* Current Time Indicator */}
              <AnimatePresence>
                {getCurrentTimePosition() !== null && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute left-0 right-0 z-20 pointer-events-none flex items-center"
                    style={{ top: `${getCurrentTimePosition()}rem` }}
                  >
                    <div className="h-px bg-accent w-full shadow-[0_0_8px_rgba(0,217,255,0.5)]" />
                    <div className="w-2 h-2 rounded-full bg-accent absolute -left-1 shadow-[0_0_8px_rgba(0,217,255,0.8)]" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sessions */}
              {rooms.map((room, roomIdx) => (
                <div key={room.id} className="absolute inset-0 flex">
                  {mockEvent.sessions
                    .filter(s => s.roomId === room.id)
                    .map(session => {
                      const startRow = timeToGridRow(session.startTime);
                      const endRow = timeToGridRow(session.endTime);
                      const durationRows = endRow - startRow;
                      const isSessionLive = isLive(session);

                      return (
                        <motion.div
                          key={session.id}
                          layoutId={session.id}
                          className="absolute p-1 transition-all z-10"
                          style={{ 
                            top: `${(startRow - 1) * 1}rem`, 
                            height: `${durationRows * 1}rem`,
                            left: selectedRoom ? '0' : `${(100 / rooms.length) * roomIdx}%`,
                            width: selectedRoom ? '100%' : `${100 / rooms.length}%`
                          }}
                        >
                          <Link 
                            to="/session/$sessionId"
                            params={{ sessionId: session.id }}
                            className={cn(
                              "h-full w-full rounded-xl border bg-card/80 backdrop-blur-sm p-3 flex flex-col gap-1 overflow-hidden group cursor-pointer hover:border-primary/50 hover:bg-card transition-all",
                              isSessionLive && "border-primary/50 ring-1 ring-primary/20 bg-primary/5"
                            )}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-[10px] font-bold text-primary shrink-0">
                                {session.startTime} - {session.endTime}
                              </span>
                              {isSessionLive && (
                                <Badge variant="secondary" className="h-4 px-1 text-[8px] animate-pulse">LIVE</Badge>
                              )}
                            </div>
                            <h4 className="font-bold text-xs line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                              {session.title}
                            </h4>
                            <div className="mt-auto flex items-center justify-between">
                              <div className="flex -space-x-2">
                                {session.speakers.slice(0, 2).map(s => (
                                  <img 
                                    key={s.id} 
                                    src={s.photo} 
                                    alt={s.name} 
                                    className="w-5 h-5 rounded-full border-2 border-background object-cover" 
                                  />
                                ))}
                              </div>
                              <button 
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  toggleFavorite(session.id);
                                }}
                                className={cn(
                                  "p-1.5 rounded-md hover:bg-primary/10 transition-colors",
                                  favorites.includes(session.id) ? "text-primary" : "text-muted-foreground"
                                )}
                              >
                                <Heart className={cn("w-3.5 h-3.5", favorites.includes(session.id) && "fill-primary")} />
                              </button>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: hsl(var(--muted)); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: hsl(var(--muted-foreground) / 0.5); }
      `}} />
    </div>
  );
}
