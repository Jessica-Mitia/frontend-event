import React, { useState, useEffect } from 'react';
import { mockEvent, Session } from '../lib/mock-data';
import { Heart, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';
import { Link } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';

export function FavoritesPage() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('es-favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const favoriteSessions = mockEvent.sessions.filter(s => favorites.includes(s.id));

  const removeFavorite = (id: string) => {
    const next = favorites.filter(f => f !== id);
    setFavorites(next);
    localStorage.setItem('es-favorites', JSON.stringify(next));
  };

  return (
    <div className="py-12 px-4 lg:px-8 max-w-7xl mx-auto flex flex-col gap-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">Mon Itinéraire</h1>
        <p className="text-muted-foreground">Retrouvez toutes les sessions que vous avez ajoutées à vos favoris.</p>
      </header>

      <section className="grid gap-6">
        <AnimatePresence mode="popLayout">
          {favoriteSessions.length > 0 ? (
            favoriteSessions.map((session, index) => (
              <motion.div
                key={session.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative overflow-hidden rounded-2xl border bg-card p-6 flex flex-col md:flex-row gap-6 items-center"
              >
                <div className="flex flex-col items-center justify-center min-w-[100px] py-4 rounded-xl bg-muted/50">
                  <span className="text-2xl font-bold">{session.startTime}</span>
                </div>

                <div className="flex-1 flex flex-col gap-1">
                  <h3 className="text-xl font-bold">{session.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {session.endTime}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {session.roomName}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeFavorite(session.id)}
                    className="text-primary hover:bg-primary/10"
                  >
                    <Heart className="w-5 h-5 fill-primary" />
                  </Button>
                  <Link to="/session/$sessionId" params={{ sessionId: session.id }}>
                    <Button variant="outline">
                      Détails
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center gap-6 border border-dashed rounded-3xl">
              <Heart className="w-12 h-12 text-muted-foreground opacity-20" />
              <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">Votre itinéraire est vide</p>
                <p className="text-muted-foreground">Ajoutez des sessions à vos favoris depuis le planning pour les retrouver ici.</p>
              </div>
              <Link to="/event">
                <Button>Voir le planning</Button>
              </Link>
            </div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
