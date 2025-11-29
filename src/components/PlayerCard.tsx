import React from 'react';
import { motion } from 'framer-motion';

interface Player {
  id: number;
  name: string;
  avatar: string;
  team: string;
  role: string;
  kda: string;
  rating: number;
}

interface PlayerCardProps {
  player: Player;
  index: number;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, index }) => {
  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      'DPS': 'from-red-500 to-pink-500',
      'Tank': 'from-blue-500 to-cyan-500',
      'Support': 'from-green-500 to-emerald-500',
      'Flex': 'from-purple-500 to-indigo-500',
    };
    return colors[role] || 'from-gray-500 to-gray-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition-all"
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-[#007BFF] to-[#7B1FA2]">
            <img
              src={player.avatar}
              alt={player.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = `<span class="text-white text-xl font-bold flex items-center justify-center h-full">${player.name.charAt(0)}</span>`;
              }}
            />
          </div>
          <div className={`absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br ${getRoleColor(player.role)} rounded-full flex items-center justify-center text-xs text-white font-bold`}>
            {player.role.charAt(0)}
          </div>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-gray-800">{player.name}</h3>
          <p className="text-sm text-gray-500">{player.team}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Rôle</span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getRoleColor(player.role)} text-white`}>
            {player.role}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">KDA</span>
          <span className="font-semibold text-gray-800">{player.kda}</span>
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600">Rating</span>
            <span className="font-semibold">{player.rating}/100</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${player.rating}%` }}
              transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
              className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] h-2 rounded-full"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PlayerCard;
