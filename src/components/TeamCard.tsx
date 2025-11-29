import React from 'react';
import { motion } from 'framer-motion';

interface Team {
  id: number;
  name: string;
  logo: string;
  players: number;
  wins: number;
  losses: number;
  rank: number;
}

interface TeamCardProps {
  team: Team;
  index: number;
}

const TeamCard: React.FC<TeamCardProps> = ({ team, index }) => {
  const winRate = ((team.wins / (team.wins + team.losses)) * 100).toFixed(0);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center">
            <img
              src={team.logo}
              alt={team.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = `<span class="text-white text-xl font-bold">${team.name.charAt(0)}</span>`;
              }}
            />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{team.name}</h3>
            <p className="text-sm text-gray-500">{team.players} joueurs</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-[#007BFF]">#{team.rank}</div>
          <div className="text-xs text-gray-500">Rang</div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Victoires</span>
          <span className="font-semibold text-green-600">{team.wins}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Défaites</span>
          <span className="font-semibold text-red-600">{team.losses}</span>
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600">Taux de victoire</span>
            <span className="font-semibold">{winRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${winRate}%` }}
              transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
              className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] h-2 rounded-full"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamCard;
