import Acara from "@/components/sections/Acara";
import Countdown from "@/components/sections/Countdown";
import Galeri from "@/components/sections/Galeri";
import Hadiah from "@/components/sections/Hadiah";
import KisahCinta from "@/components/sections/KisahCinta";
import Mempelai from "@/components/sections/Mempelai";
import Penutup from "@/components/sections/Penutup";
import Protokol from "@/components/sections/Protokol";
import Rsvp from "@/components/sections/Rsvp";
import Salam from "@/components/sections/Salam";
import Ucapan from "@/components/sections/Ucapan";
import BottomNav from "@/components/BottomNav";
import MusicPlayer from "@/components/MusicPlayer";
import ScrollReveal from "@/components/ScrollReveal";
import Cover from "@/components/sections/Cover";
import DeviceShell from "@/components/DeviceShell";

export default function HomePage() {
  return (
    <DeviceShell>
      <Cover />
      <div id="undangan-content" className="invitation-content" hidden>
        <ScrollReveal />
        <main className="invitation-content__main">
          <Salam />
          <Mempelai />
          <Acara />
          <Countdown />
          <KisahCinta />
          <Galeri />
          <Rsvp />
          <Ucapan />
          <Hadiah />
          <Protokol />
        </main>
        <BottomNav />
        <Penutup />
        <MusicPlayer />
      </div>
    </DeviceShell>
  );
}
