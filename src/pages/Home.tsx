import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const videos = [
  {
    id: '1',
    title: 'Lightswind UI: The Future of Component Libraries',
    thumbnail: 'https://picsum.photos/seed/lightswind/640/360',
    channelName: 'Lightswind Dev',
    channelAvatar: 'https://github.com/shadcn.png',
    views: '1.2M',
    uploaded: '2 days ago',
  },
  {
    id: '2',
    title: 'Building a Full-Stack App with React and Node.js',
    thumbnail: 'https://picsum.photos/seed/reactnode/640/360',
    channelName: 'Code Master',
    channelAvatar: 'https://github.com/shadcn.png',
    views: '890K',
    uploaded: '1 week ago',
  },
  {
    id: '3',
    title: 'Mastering Tailwind CSS for Modern Web Design',
    thumbnail: 'https://picsum.photos/seed/tailwind/640/360',
    channelName: 'Design Pro',
    channelAvatar: 'https://github.com/shadcn.png',
    views: '540K',
    uploaded: '3 days ago',
  },
  {
    id: '4',
    title: 'Introduction to TypeScript: A Beginner\'s Guide',
    thumbnail: 'https://picsum.photos/seed/typescript/640/360',
    channelName: 'TS Academy',
    channelAvatar: 'https://github.com/shadcn.png',
    views: '320K',
    uploaded: '5 days ago',
  },
  {
    id: '5',
    title: 'Advanced React Hooks: Beyond useState and useEffect',
    thumbnail: 'https://picsum.photos/seed/hooks/640/360',
    channelName: 'React Guru',
    channelAvatar: 'https://github.com/shadcn.png',
    views: '1.1M',
    uploaded: '4 weeks ago',
  },
  {
    id: '6',
    title: 'Deploying React Apps to Vercel and Netlify',
    thumbnail: 'https://picsum.photos/seed/deploy/640/360',
    channelName: 'DevOps Simplified',
    channelAvatar: 'https://github.com/shadcn.png',
    views: '760K',
    uploaded: '1 month ago',
  },
];

const HomePage = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {videos.map((video) => (
        <Link to={`/watch/${video.id}`} key={video.id}>
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardContent className="p-0">
              <AspectRatio ratio={16 / 9}>
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="rounded-t-lg object-cover w-full h-full"
                />
              </AspectRatio>
              <div className="p-4">
                <h3 className="text-lg font-semibold line-clamp-2 mb-2">{video.title}</h3>
                <div className="flex items-center gap-2 mb-1">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={video.channelAvatar} alt={video.channelName} />
                    <AvatarFallback>{video.channelName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <p className="text-sm text-muted-foreground">{video.channelName}</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {video.views} views &bull; {video.uploaded}
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default HomePage;
