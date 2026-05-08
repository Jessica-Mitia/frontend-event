import React, { useState, useEffect } from 'react';
import { mockEvent, mockSpeakers, Session, Question } from '../lib/mock-data';
import { Clock, MapPin, Users, Send, ThumbsUp, ArrowLeft, MessageSquare, Heart } from 'lucide-react';
import { Button, Input, Badge } from '@blinkdotnew/ui';
import { Link, useParams } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';

export function SessionPage() {
  const { sessionId } = useParams({ from: '/session/$sessionId' });
  const session = mockEvent.sessions.find(s => s.id === sessionId);
  
  const [questions, setQuestions] = useState<Question[]>(session?.questions || []);
  const [newQuestion, setNewQuestion] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    const saved = localStorage.getItem('es-favorites');
    if (saved && sessionId) {
      setIsFavorite(JSON.parse(saved).includes(sessionId));
    }
    return () => clearInterval(timer);
  }, [sessionId]);

  const toggleFavorite = () => {
    if (!sessionId) return;
    const saved = localStorage.getItem('es-favorites');
    let favorites = saved ? JSON.parse(saved) : [];
    if (favorites.includes(sessionId)) {
      favorites = favorites.filter((f: string) => f !== sessionId);
      setIsFavorite(false);
    } else {
      favorites.push(sessionId);
      setIsFavorite(true);
    }
    localStorage.setItem('es-favorites', JSON.stringify(favorites));
  };

  if (!session) return <div>Session non trouvée.</div>;

  const isLive = () => {
    const [startH, startM] = session.startTime.split(':').map(Number);
    const [endH, endM] = session.endTime.split(':').map(Number);
    const nowH = currentTime.getHours();
    const nowM = currentTime.getMinutes();
    const nowTotal = nowH * 60 + nowM;
    const startTotal = startH * 60 + startM;
    const endTotal = endH * 60 + endM;
    return nowTotal >= startTotal && nowTotal <= endTotal;
  };

  const handleUpvote = (id: string) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, upvotes: q.upvotes + 1 } : q));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    
    const question: Question = {
      id: Math.random().toString(36).substr(2, 9),
      content: newQuestion,
      author: authorName || 'Anonyme',
      upvotes: 0,
      createdAt: new Date().toISOString()
    };
    
    setQuestions([question, ...questions]);
    setNewQuestion('');
    setAuthorName('');
  };

  const sortedQuestions = [...questions].sort((a, b) => b.upvotes - a.upvotes);

  return (
    <div className="py-12 px-4 lg:px-8 max-w-4xl mx-auto flex flex-col gap-12">
      <Link to="/event" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm w-fit">
        <ArrowLeft className="w-4 h-4" />
        Retour au planning
      </Link>

      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1">
              <Clock className="w-4 h-4" /> {session.startTime} — {session.endTime}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1">
              <MapPin className="w-4 h-4" /> {session.roomName}
            </Badge>
            {isLive() && <Badge variant="secondary" className="animate-pulse">LIVE</Badge>}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleFavorite}
            className={`flex items-center gap-2 ${isFavorite ? 'text-primary bg-primary/10' : ''}`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-primary' : ''}`} />
            {isFavorite ? 'Dans mes favoris' : 'Ajouter aux favoris'}
          </Button>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{session.title}</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">{session.description}</p>
      </section>

      <section className="grid md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" /> Intervenants
          </h3>
          <div className="grid gap-4">
            {session.speakers.map(speaker => (
              <Link key={speaker.id} to="/speaker/$speakerId" params={{ speakerId: speaker.id }} className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:border-primary transition-all">
                <img src={speaker.photo} alt={speaker.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold">{speaker.name}</p>
                  <p className="text-xs text-muted-foreground line-clamp-1">{speaker.bio}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" /> Q&A en direct
          </h3>

          {!isLive() ? (
            <div className="p-8 rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center text-center gap-4 bg-muted/20">
               <Clock className="w-8 h-8 text-muted-foreground opacity-20" />
               <p className="text-muted-foreground">La session n'a pas encore commencé. <br />Le Q&A sera disponible une fois en direct.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-6 rounded-2xl border bg-primary/5 border-primary/20">
                <Input 
                  placeholder="Votre question..." 
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  className="bg-background border-none focus-visible:ring-1 focus-visible:ring-primary h-12"
                />
                <div className="flex gap-2">
                  <Input 
                    placeholder="Votre nom (optionnel)" 
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="bg-background border-none focus-visible:ring-1 focus-visible:ring-primary flex-1"
                  />
                  <Button type="submit" disabled={!newQuestion.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </form>

              <div className="flex flex-col gap-4">
                <AnimatePresence mode="popLayout">
                  {sortedQuestions.map((q) => (
                    <motion.div
                      key={q.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-xl border bg-card flex gap-4"
                    >
                      <div className="flex-1 flex flex-col gap-1">
                        <div className="flex justify-between items-start gap-4">
                           <span className="text-xs font-bold text-primary">{q.author}</span>
                           <span className="text-[10px] text-muted-foreground">{new Date(q.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-sm">{q.content}</p>
                      </div>
                      <button 
                        onClick={() => handleUpvote(q.id)}
                        className="flex flex-col items-center gap-1 group"
                      >
                        <div className="p-2 rounded-lg bg-secondary group-hover:bg-primary/20 group-hover:text-primary transition-all">
                          <ThumbsUp className={`w-4 h-4 ${q.upvotes > 0 ? 'fill-primary text-primary' : ''}`} />
                        </div>
                        <span className="text-xs font-bold">{q.upvotes}</span>
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {questions.length === 0 && (
                  <p className="text-center text-muted-foreground text-sm italic py-4">Soyez le premier à poser une question !</p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
