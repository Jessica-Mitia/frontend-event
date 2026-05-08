import React from 'react';
import { mockEvent } from '../lib/mock-data';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@blinkdotnew/ui';
import { motion } from 'framer-motion';

export function HomePage() {
  return (
    <div className="flex flex-col gap-16 py-12 px-4 lg:px-8 max-w-7xl mx-auto">
      <section className="text-center flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Prochains événements
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tighter"
        >
          Vivez vos événements <br />
          <span className="text-primary">en temps réel</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-muted-foreground max-w-2xl"
        >
          EventSync transforme vos conférences et workshops en expériences interactives.
          Planning dynamique, Q&A en direct et itinéraire personnalisé.
        </motion.p>
      </section>

      <section className="grid md:grid-cols-1 gap-8">
        <motion.div
          whileHover={{ y: -5 }}
          className="group relative overflow-hidden rounded-3xl border bg-card p-8 lg:p-12 flex flex-col lg:flex-row gap-12 items-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10" />
          
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="text-4xl font-bold tracking-tight">{mockEvent.title}</h2>
            <p className="text-lg text-muted-foreground">{mockEvent.description}</p>
            
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>{mockEvent.startDate} — {mockEvent.endDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>{mockEvent.location}</span>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/event">
                <Button size="lg" className="group">
                  Accéder au planning
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-1/3 aspect-square rounded-2xl bg-gradient-to-br from-primary to-accent opacity-20 flex items-center justify-center relative">
             <Calendar className="w-32 h-32 text-white" />
             <div className="absolute inset-0 border border-white/20 rounded-2xl m-4" />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
