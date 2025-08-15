import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function ArticleSection() {
  return (
    <section className="bg-white py-6">
      <div className="container mx-auto">
        <h2 className="text-xl font-semibold mb-4">Latest articles</h2>
        <div className="flex items-center gap-4 flex-wrap bg-gray-100 px-4 py-2">
          <div className="flex gap-2 flex-wrap">
            <button className="px-4 py-1 rounded-full bg-gray-200 hover:bg-gray-300">
              Highlight
            </button>
            <button className="px-4 py-1 rounded-full bg-gray-200 hover:bg-gray-300">
              Cat
            </button>
            <button className="px-4 py-1 rounded-full bg-gray-200 hover:bg-gray-300">
              Inspiration
            </button>
            <button className="px-4 py-1 rounded-full bg-gray-200 hover:bg-gray-300">
              General
            </button>
          </div>

          <div className="relative ml-auto w-64">
            <Input type="search" placeholder="Search" className="pl-10" />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
