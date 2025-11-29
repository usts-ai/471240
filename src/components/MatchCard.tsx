import React from 'react';
import { motion } from 'framer-motion';

interface Match {
  id: number;
  team1: { name: string; logo: string; score: number };
  team2: { name: string; logo: string; score: number };
  status: 'live' | 'upcoming' | 'finished';
  date: string;
  game: string;
}

interface MatchCardProps {
  match: Match;
  index: number;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, index }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-red-500 animate-pulse';
      case 'upcoming':
        return 'bg-blue-500';
      case 'finished':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'live':
        return 'EN DIRECT';
      case 'upcoming':
        return 'À VENIR';
      case 'finished':
        return 'TERMINÉ';
      default:
        return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-gray-500">{match.date}</span>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(match.status)}`}>
          {getStatusText(match.status)}
        </span>
      </div>

      <div className="text-center mb-4">
        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{match.game}</span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center">
              <img
                src={match.team1.logo}
                alt={match.team1.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = `<span class="text-white text-lg font-bold">${match.team1.name.charAt(0)}</span>`;
                }}
              />
            </div>
            <span className="font-semibold text-gray-800 flex-1 text-left">{match.team1.name}</span>
          </div>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="text-2xl font-bold text-gray-800 min-w-[3rem] text-center"
          >
            {match.team1.score}
          </motion.span>
        </div>

        <div className="text-center text-gray-400 font-bold">VS</div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center">
              <img
                src={match.team2.logo}
                alt={match.team2.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = `<span class="text-white text-lg font-bold">${match.team2.name.charAt(0)}</span>`;
                }}
              />
            </div>
            <span className="font-semibold text-gray-800 flex-1 text-left">{match.team2.name}</span>
          </div>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.4 }}
            className="text-2xl font-bold text-gray-800 min-w-[3rem] text-center"
          >
            {match.team2.score}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};

export default MatchCard;
