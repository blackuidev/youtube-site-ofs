import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, PlaySquare, Users, History, Library, Clapperboard, Clock, ThumbsUp, ChevronDown, Settings, Flag, HelpCircle, Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const mainNavigation = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Shorts', icon: PlaySquare, path: '/shorts' },
  { name: 'Subscriptions', icon: Users, path: '/subscriptions' },
];

const libraryNavigation = [
  { name: 'Library', icon: Library, path: '/library' },
  { name: 'History', icon: History, path: '/history' },
  { name: 'Your Videos', icon: Clapperboard, path: '/your-videos' },
  { name: 'Watch Later', icon: Clock, path: '/watch-later' },
  { name: 'Liked Videos', icon: ThumbsUp, path: '/liked-videos' },
];

const subscriptions = [
  { name: 'Channel 1', avatar: 'https://github.com/shadcn.png' },
  { name: 'Channel 2', avatar: 'https://github.com/shadcn.png' },
  { name: 'Channel 3', avatar: 'https://github.com/shadcn.png' },
  { name: 'Channel 4', avatar: 'https://github.com/shadcn.png' },
  { name: 'Channel 5', avatar: 'https://github.com/shadcn.png' },
];

export function Sidebar() {
  return (
    <aside className="fixed top-16 left-0 z-40 w-60 h-[calc(100vh-4rem)] bg-background border-r p-4 hidden md:block">
      <ScrollArea className="h-full pr-2">
        <nav className="space-y-1">
          {mainNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted ${
                  isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
        <Separator className="my-4" />
        <nav className="space-y-1">
          <h3 className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground">You</h3>
          {libraryNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted ${
                  isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
          <button className="flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted text-muted-foreground w-full">
            <ChevronDown className="h-5 w-5" />
            Show more
          </button>
        </nav>
        <Separator className="my-4" />
        <nav className="space-y-1">
          <h3 className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground">Subscriptions</h3>
          {subscriptions.map((item) => (
            <Link
              key={item.name}
              to={`/channel/${item.name.toLowerCase().replace(/\s/g, '-')}`}
              className="flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted text-muted-foreground"
            >
              <Avatar className="h-6 w-6">
                <AvatarImage src={item.avatar} alt={item.name} />
                <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {item.name}
            </Link>
          ))}
        </nav>
        <Separator className="my-4" />
        <nav className="space-y-1">
          <h3 className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground">Explore</h3>
          {/* Add explore items here */}
          <Link to="/trending" className="flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted text-muted-foreground">
            <Send className="h-5 w-5" /> Trending
          </Link>
        </nav>
        <Separator className="my-4" />
        <nav className="space-y-1">
          <Link to="/settings" className="flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted text-muted-foreground">
            <Settings className="h-5 w-5" /> Settings
          </Link>
          <Link to="/report-history" className="flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted text-muted-foreground">
            <Flag className="h-5 w-5" /> Report history
          </Link>
          <Link to="/help" className="flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted text-muted-foreground">
            <HelpCircle className="h-5 w-5" /> Help
          </Link>
          <Link to="/feedback" className="flex items-center gap-4 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted text-muted-foreground">
            <Send className="h-5 w-5" /> Send feedback
          </Link>
        </nav>
        <div className="mt-4 px-3 text-xs text-muted-foreground">
          <p>&copy; 2024 Google LLC</p>
        </div>
      </ScrollArea>
    </aside>
  );
}
