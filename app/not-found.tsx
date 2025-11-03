import Link from "next/link";
import Pill from "../components/Pill";
import Button from "../components/Button";
import Card from "../components/Card";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col py-22 md:py-32 px-4 md:px-16 items-center justify-center text-center">
        <Pill color="red">404 Error</Pill>
        
        <h1 className="pt-4 text-6xl md:text-8xl font-bold text-black mb-4">
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
          Page Not Found
        </h2>
        
        <p className="text-lg text-gray-600 mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Card>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              What can you do?
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Go back to the homepage and create beautiful thank you cards
            </p>
            <Link href="/">
              <Button variant="primary">
                Go Home
              </Button>
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}