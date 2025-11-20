import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, Bell, Video, User, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b h-16 flex items-center px-4 md:px-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <Youtube className="h-6 w-6 text-red-600" />
          <span className="sr-only sm:not-sr-only">YouTube</span>
        </Link>
      </div>
      <div className="flex-1 max-w-lg mx-auto px-4">
        <div className="relative flex items-center w-full">
          <Input
            type="search"
            placeholder="Search"
            className="w-full pl-10 pr-4 rounded-full h-9"
          />
          <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
          <Button variant="ghost" size="icon" className="ml-2 rounded-full">
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Video className="h-5 w-5" />
          <Badge variant="destructive" className="absolute -top-1 -right-1 h-3 w-3 p-0 flex items-center justify-center text-[0.6rem]">
            +
          </Badge>
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <Badge variant="destructive" className="absolute -top-1 -right-1 h-3 w-3 p-0 flex items-center justify-center text-[0.6rem]">
            9+
          </Badge>
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
