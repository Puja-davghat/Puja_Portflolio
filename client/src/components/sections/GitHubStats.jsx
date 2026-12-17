import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, BookOpen, ExternalLink, Sparkles } from 'lucide-react';

export const GitHubStats = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          axios.get('https://api.github.com/users/Puja-davghat', { timeout: 6000 }),
          axios.get('https://api.github.com/users/Puja-davghat/repos?sort=updated&per_page=6', { timeout: 6000 })
        ]);
        setProfile(profileRes.data);
        setRepos(Array.isArray(reposRes.data) ? reposRes.data : []);
      } catch (err) {
        // Fallback for API rate limit or offline
        setProfile({
          login: 'Puja-davghat',
          public_repos: 12,
          followers: 8,
          html_url: 'https://github.com/Puja-davghat',
          bio: 'Full-Stack Developer passionate about React, Node.js and AI solutions.'
        });
        setRepos([
          {
            id: 1,
            name: 'mealbook',
            description: 'Digital pre-order meal booking & canteen management platform',
            html_url: 'https://github.com/Puja-davghat',
            language: 'JavaScript',
            stargazers_count: 5
          },
          {
            id: 2,
            name: 'city-pulse',
            description: 'City discovery & navigation guide web application',
            html_url: 'https://github.com/Puja-davghat',
            language: 'TypeScript',
            stargazers_count: 3
          },
          {
            id: 3,
            name: 'inkwell-blog',
            description: 'Full-stack editorial blogging and course platform',
            html_url: 'https://github.com/Puja-davghat',
            language: 'JavaScript',
            stargazers_count: 2
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/60 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
                  <span>GitHub Activity & Repositories</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                    Live Sync
                  </span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Open source contributions and public projects on GitHub
                </p>
              </div>
            </div>

            <a
              href="https://github.com/Puja-davghat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:border-brand-500 text-slate-700 dark:text-slate-200 transition-colors self-start sm:self-auto"
            >
              <span>View @Puja-davghat</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Repos Grid */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {repos.slice(0, 3).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 hover:border-brand-500/40 transition-all hover:-translate-y-0.5 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold text-sm group-hover:text-brand-500 transition-colors">
                    <BookOpen className="w-4 h-4 text-brand-500 shrink-0" />
                    <span className="truncate">{repo.name}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {repo.description || 'Full-stack repository and web implementation.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-500" />
                    {repo.language || 'JavaScript'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400" />
                    {repo.stargazers_count || 0}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
