import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ThumbsUp, ThumbsDown, Share2, MoreHorizontal, Download, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const sampleVideo = {
  id: '1',
  title: 'Lightswind UI: The Future of Component Libraries - Detailed Overview',
  description: 'Dive deep into the Lightswind UI library and discover how it can revolutionize your web development workflow. This video covers installation, core concepts, and advanced usage patterns.',
  views: '1,234,567',
  uploaded: '2 days ago',
  likes: '120K',
  dislikes: '2.5K',
  channelName: 'Lightswind Dev',
  channelAvatar: 'https://github.com/shadcn.png',
  subscribers: '500K',
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1', // Placeholder for actual video
};

const relatedVideos = [
  {
    id: '2',
    title: 'Building a Full-Stack App with React and Node.js',
    thumbnail: 'https://picsum.photos/seed/reactnode-related/320/180',
    channelName: 'Code Master',
    views: '890K',
    uploaded: '1 week ago',
  },
  {
    id: '3',
    title: 'Mastering Tailwind CSS for Modern Web Design',
    thumbnail: 'https://picsum.photos/seed/tailwind-related/320/180',
    channelName: 'Design Pro',
    views: '540K',
    uploaded: '3 days ago',
  },
  {
    id: '4',
    title: 'Introduction to TypeScript: A Beginner\'s Guide',
    thumbnail: 'https://picsum.photos/seed/typescript-related/320/180',
    channelName: 'TS Academy',
    views: '320K',
    uploaded: '5 days ago',
  },
  {
    id: '5',
    title: 'Advanced React Hooks: Beyond useState and useEffect',
    thumbnail: 'https://picsum.photos/seed/hooks-related/320/180',
    channelName: 'React Guru',
    views: '1.1M',
    uploaded: '4 weeks ago',
  },
];

const WatchPage = () => {
  const { id } = useParams(); // Get video ID from URL
  const video = sampleVideo; // In a real app, fetch video data based on ID

  if (!video) {
    return <div className="p-4 text-center">Video not found.</div>;
  }

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4 max-w-[1700px] mx-auto">
      <div className="flex-1 lg:max-w-[calc(100%-350px)]">
        {/* Video Player */}
        <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4">
          <iframe
            className="w-full h-full"
            src={video.videoUrl}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={video.title}
          ></iframe>
        </div>

        {/* Video Details */}
        <h1 className="text-2xl font-bold mb-2">{video.title}</h1>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={video.channelAvatar} alt={video.channelName} />
              <AvatarFallback>{video.channelName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <Link to={`/channel/${video.channelName.toLowerCase().replace(/\s/g, '-')}`} className="font-semibold hover:underline">
                {video.channelName}
              </Link>
              <p className="text-sm text-muted-foreground">{video.subscribers} subscribers</p>
            </div>
            <Button className="rounded-full px-4 ml-2">Subscribe</Button>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Button variant="ghost" className="rounded-full gap-1">
              <ThumbsUp className="h-4 w-4" /> {video.likes}
            </Button>
            <Button variant="ghost" className="rounded-full gap-1">
              <ThumbsDown className="h-4 w-4" />
            </Button>
            <Button variant="ghost" className="rounded-full gap-1">
              <Share2 className="h-4 w-4" /> Share
            </Button>
            <Button variant="ghost" className="rounded-full gap-1">
              <Download className="h-4 w-4" /> Download
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="bg-muted p-3 rounded-lg text-sm mb-4">
          <p className="font-semibold mb-1">
            {video.views} views &bull; {video.uploaded}
          </p>
          <p className="whitespace-pre-wrap">{video.description}</p>
          <Button variant="link" className="p-0 h-auto text-sm text-foreground">Show more</Button>
        </div>

        {/* Comments Section Placeholder */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-4">
            <MessageCircle className="inline-block h-5 w-5 mr-2" />
            {/* Placeholder for comment count */}
            Comments
          </h2>
          {/* Add comment input and list here */}
          <div className="flex items-center gap-2 mb-4">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://github.com/shadcn.png" alt="Your Avatar" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <input
              type="text"
              placeholder="Add a comment..."
              className="flex-1 border-b pb-1 focus:outline-none focus:border-foreground bg-transparent"
            />
          </div>
          <div className="text-muted-foreground text-sm">
            No comments yet. Be the first to comment!
          </div>
        </div>
      </div>

      {/* Related Videos */}
      <div className="w-full lg:w-80">
        <ScrollArea className="h-[calc(100vh-100px)] lg:h-[calc(100vh-100px)]"> {/* Adjust height dynamically */}
          <h2 className="text-lg font-semibold mb-4">Related Videos</h2>
          <div className="space-y-4">
            {relatedVideos.map((relVideo) => (
              <Link to={`/watch/${relVideo.id}`} key={relVideo.id} className="flex gap-2">
                <div className="w-1/2 flex-shrink-0 aspect-video rounded-lg overflow-hidden">
                  <img
                    src={relVideo.thumbnail}
                    alt={relVideo.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold line-clamp-2">{relVideo.title}</h3>
                  <p className="text-xs text-muted-foreground">{relVideo.channelName}</p>
                  <p className="text-xs text-muted-foreground">
                    {relVideo.views} views &bull; {relVideo.uploaded}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default WatchPage;
