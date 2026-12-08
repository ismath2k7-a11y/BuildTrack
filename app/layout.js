import "./globals.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { ProjectProvider } from "../context/ProjectContext";

export const metadata = {
  title: "BuildTrack",
  description: "Smart Construction Management System"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <ProjectProvider>

          <div className="flex min-h-screen bg-slate-100">

            <Sidebar />

            <div className="flex-1 min-w-0">

              <Header />

              {children}

            </div>

          </div>

        </ProjectProvider>

      </body>
    </html>
  );
}