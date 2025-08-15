import { Button } from "@/components/ui/button";
export function NavBar() {
  return (
    <div className="bg-white  border-gray-300 border-2">
      <nav className="flex justify-between items-center lg:py-8 flex-row py-3">
        <div className="flex items-center">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-1000 lg:ml-30 ml-5">
            Kritsiri<span className="text-green-500">.</span>
          </h1>
        </div>
        <div className="flex items-center space-x-2 lg:space-x-3 lg:mr-25 mr-5">
          <Button
            variant="outline"
            className="text-[16px] bg-white border-gray-300 text-gray-700 hover:bg-[#26231E] hover:text-white rounded-3xl px-8"
          >
            Log in
          </Button>
          <Button
            variant="outline"
            className="text-[16px] bg-white border-gray-300 text-gray-700 hover:bg-[#26231E] hover:text-white rounded-3xl px-8"
          >
            Sign up
          </Button>
        </div>
      </nav>
    </div>
  );
}
