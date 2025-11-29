import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import TeamCard from '../components/TeamCard';
import PlayerCard from '../components/PlayerCard';
import MatchCard from '../components/MatchCard';
import Chart from '../components/Chart';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Équipes actives',
      value: '24',
      icon: '👥',
      gradient: 'bg-gradient-to-br from-[#007BFF] to-[#40E0D0]',
      trend: { value: 12, isPositive: true },
    },
    {
      title: 'Joueurs inscrits',
      value: '156',
      icon: '🎮',
      gradient: 'bg-gradient-to-br from-[#7B1FA2] to-[#40E0D0]',
      trend: { value: 8, isPositive: true },
    },
    {
      title: 'Matchs joués',
      value: '342',
      icon: '⚔️',
      gradient: 'bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]',
      trend: { value: 23, isPositive: true },
    },
    {
      title: 'Taux de participation',
      value: '94%',
      icon: '📊',
      gradient: 'bg-gradient-to-br from-[#40E0D0] to-[#007BFF]',
      trend: { value: 5, isPositive: true },
    },
  ];

  const teams = [
    {
      id: 1,
      name: 'Thunder Esports',
      logo: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=100&h=100&fit=crop',
      players: 6,
      wins: 18,
      losses: 2,
      rank: 1,
    },
    {
      id: 2,
      name: 'Dragon Warriors',
      logo: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&h=100&fit=crop',
      players: 5,
      wins: 16,
      losses: 4,
      rank: 2,
    },
    {
      id: 3,
      name: 'Phoenix Rising',
      logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
      players: 6,
      wins: 15,
      losses: 5,
      rank: 3,
    },
    {
      id: 4,
      name: 'Shadow Legends',
      logo: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop',
      players: 5,
      wins: 14,
      losses: 6,
      rank: 4,
    },
  ];

  const players = [
    {
      id: 1,
      name: 'Alex "Nexus" Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      team: 'Thunder Esports',
      role: 'DPS',
      kda: '3.2/1.1/8.5',
      rating: 95,
    },
    {
      id: 2,
      name: 'Sarah "Frost" Martinez',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      team: 'Dragon Warriors',
      role: 'Support',
      kda: '1.8/0.9/12.3',
      rating: 92,
    },
    {
      id: 3,
      name: 'Marcus "Titan" Johnson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      team: 'Phoenix Rising',
      role: 'Tank',
      kda: '2.1/1.5/9.8',
      rating: 88,
    },
    {
      id: 4,
      name: 'Emma "Vortex" Williams',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      team: 'Shadow Legends',
      role: 'Flex',
      kda: '2.9/1.2/7.4',
      rating: 90,
    },
  ];

  const matches = [
    {
      id: 1,
      team1: {
        name: 'Thunder Esports',
        logo: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=100&h=100&fit=crop',
        score: 3,
      },
      team2: {
        name: 'Dragon Warriors',
        logo: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&h=100&fit=crop',
        score: 1,
      },
      status: 'live' as const,
      date: 'Aujourd\'hui, 20:00',
      game: 'Valorant',
    },
    {
      id: 2,
      team1: {
        name: 'Phoenix Rising',
        logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
        score: 2,
      },
      team2: {
        name: 'Shadow Legends',
        logo: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop',
        score: 2,
      },
      status: 'upcoming' as const,
      date: 'Demain, 19:00',
      game: 'CS:GO',
    },
    {
      id: 3,
      team1: {
        name: 'Thunder Esports',
        logo: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=100&h=100&fit=crop',
        score: 3,
      },
      team2: {
        name: 'Phoenix Rising',
        logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
        score: 0,
      },
      status: 'finished' as const,
      date: 'Hier, 18:00',
      game: 'League of Legends',
    },
  ];

  const performanceData = [
    { label: 'Lundi', value: 45, color: 'from-[#007BFF] to-[#40E0D0]' },
    { label: 'Mardi', value: 52, color: 'from-[#7B1FA2] to-[#40E0D0]' },
    { label: 'Mercredi', value: 48, color: 'from-[#00C9FF] to-[#92FE9D]' },
    { label: 'Jeudi', value: 61, color: 'from-[#40E0D0] to-[#007BFF]' },
    { label: 'Vendredi', value: 55, color: 'from-[#007BFF] to-[#7B1FA2]' },
    { label: 'Samedi', value: 68, color: 'from-[#00C9FF] to-[#92FE9D]' },
    { label: 'Dimanche', value: 72, color: 'from-[#7B1FA2] to-[#40E0D0]' },
  ];

  const gameDistribution = [
    { label: 'Valorant', value: 120, color: 'from-[#FF4655] to-[#FF6B7A]' },
    { label: 'CS:GO', value: 98, color: 'from-[#FFD700] to-[#FFA500]' },
    { label: 'League of Legends', value: 85, color: 'from-[#0AC8FF] to-[#005AFF]' },
    { label: 'Overwatch', value: 39, color: 'from-[#FF9C00] to-[#FF6B00]' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <Header />
      
      <main className="pt-20">
        <section id="dashboard" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] bg-clip-text text-transparent mb-4">
              Tableau de Bord Administrateur
            </h1>
            <p className="text-gray-600 text-lg">
              Gérez votre ligue esport en temps réel
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} delay={index * 0.1} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Chart title="Activité hebdomadaire" data={performanceData} />
            <Chart title="Répartition par jeu" data={gameDistribution} />
          </div>
        </section>

        <section id="teams" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white/50">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Équipes</h2>
            <p className="text-gray-600">Découvrez les meilleures équipes de la ligue</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teams.map((team, index) => (
              <TeamCard key={team.id} team={team} index={index} />
            ))}
          </div>
        </section>

        <section id="players" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Joueurs vedettes</h2>
            <p className="text-gray-600">Les meilleurs joueurs de la saison</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {players.map((player, index) => (
              <PlayerCard key={player.id} player={player} index={index} />
            ))}
          </div>
        </section>

        <section id="matches" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white/50">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Matchs</h2>
            <p className="text-gray-600">Suivez les matchs en direct et à venir</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match, index) => (
              <MatchCard key={match.id} match={match} index={index} />
            ))}
          </div>
        </section>

        <section id="rankings" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Classements</h2>
            <p className="text-gray-600">Le classement général de la ligue</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 text-gray-600 font-semibold">Rang</th>
                  <th className="text-left py-4 px-4 text-gray-600 font-semibold">Équipe</th>
                  <th className="text-center py-4 px-4 text-gray-600 font-semibold">V</th>
                  <th className="text-center py-4 px-4 text-gray-600 font-semibold">D</th>
                  <th className="text-center py-4 px-4 text-gray-600 font-semibold">%</th>
                  <th className="text-center py-4 px-4 text-gray-600 font-semibold">Points</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team, index) => {
                  const winRate = ((team.wins / (team.wins + team.losses)) * 100).toFixed(0);
                  const points = team.wins * 3;
                  return (
                    <motion.tr
                      key={team.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ backgroundColor: '#f9fafb' }}
                      className="border-b border-gray-100"
                    >
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                          team.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white' :
                          team.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                          team.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' :
                          'bg-gray-200 text-gray-700'
                        }`}>
                          {team.rank}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-[#007BFF] to-[#7B1FA2]">
                            <img
                              src={team.logo}
                              alt={team.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                                target.parentElement!.innerHTML = `<span class="text-white text-sm font-bold flex items-center justify-center h-full">${team.name.charAt(0)}</span>`;
                              }}
                            />
                          </div>
                          <span className="font-semibold text-gray-800">{team.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center text-green-600 font-semibold">{team.wins}</td>
                      <td className="py-4 px-4 text-center text-red-600 font-semibold">{team.losses}</td>
                      <td className="py-4 px-4 text-center font-semibold text-gray-700">{winRate}%</td>
                      <td className="py-4 px-4 text-center font-bold text-[#007BFF]">{points}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
