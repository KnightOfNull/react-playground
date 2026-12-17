import {
  CircleStar,
  Shield,
  Search,
  UserCheck,
  HelpCircle,
  ShoppingCart,
} from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useRef, useEffect } from "react";

interface HeaderTabProps {
    searchTerm: string, 
    setSearchTerm: (term: string) => void
}

export function HeaderTab({ searchTerm, setSearchTerm }: HeaderTabProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <header className="bg-white">
      <div className="flex items-center justify-between px-35 py-2 bg-slate-100">
        <div className="text-xs text-amber-600 flex items-center gap-1">
          <span aria-label="Jumia logo">
            <CircleStar className="w-5 h-5" strokeWidth={3} aria-hidden />
            <span className="sr-only">Jumia logo</span>
          </span>
          <span>Sell on Jumia</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center uppercase font-bold text-slate-800 text-md">
            JUMIA
            <CircleStar className="w-3 h-3 text-amber-600" strokeWidth={3} />
          </div>
          <div className="flex items-center uppercase text-slate-300">
            <Shield className="w-4 h-4" />
            PAY
          </div>
          <div className="flex items-center uppercase font-semibold text-slate-300">
            <CircleStar className="w-3.5 h-3.5" strokeWidth={3} />
            DELIVERY
          </div>
        </div>

        <div></div>
      </div>

      <div className="flex items-center justify-between px-35 py-3">
        <div className="flex items-center uppercase font-bold text-slate-800 text-3xl">
          JUMIA
          <CircleStar className="w-5 h-5 text-amber-600" strokeWidth={3} />
        </div>

        <div className="relative">
          <Input
            placeholder="Search products, brands and categories"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            ref={inputRef}
            className="pl-8 py-5 bg-slate-100 text-sm max-w-2xl w-2xl rounded-full"
          />
          <div className="absolute top-2.5 left-2">
            <Search className="w-5 h-5" strokeWidth={3} />
          </div>

          <Button onClick={() => (
            searchTerm.length === 0 ? 
            inputRef.current?.focus() :
            console.log('Search for:' + searchTerm)
          )} className="rounded-4xl py-5 px-3 bg-amber-600 hover:bg-amber-600 cursor-pointer  absolute right-0">
            Search
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-sm cursor-pointer">
            <UserCheck className="w-4 h-4" strokeWidth={2} />
            Hi, Godwin
          </div>

          <div className="flex items-center gap-1 text-sm cursor-pointer">
            <HelpCircle className="w-4 h-4" strokeWidth={2} />
            Help
          </div>

          <div className="flex items-center gap-1 text-sm cursor-pointer">
            <ShoppingCart className="w-4 h-4" strokeWidth={2} />
            Cart
          </div>
        </div>
      </div>
    </header>
  );
}
