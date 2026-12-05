import { createClient } from "@/lib/supabase/server";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Rentals from "@/components/Rentals";
import Gallery from "@/components/Gallery";
import Shop from "@/components/Shop";
import Testimonials from "@/components/Testimonials";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import type { ShopProduct } from "@/lib/content";

export const revalidate = 300;

export default async function Home() {
  let galleryImages: { src: string; alt: string }[] = [];
  const shopItems: Partial<Record<"decorations" | "foamcutouts" | "pinatas", ShopProduct[]>> = {};

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("gallery_images")
        .select("public_url, alt")
        .order("sort_order");
      if (data && data.length > 0) {
        galleryImages = data.map((img) => ({ src: img.public_url, alt: img.alt }));
      }

      const { data: items } = await supabase
        .from("shop_items")
        .select("name, category, image_url, badge")
        .eq("active", true)
        .order("sort_order");
      for (const item of items ?? []) {
        if (!item.image_url) continue;
        (shopItems[item.category] ??= []).push({
          name: item.name,
          src: item.image_url,
          tag: item.badge,
        });
      }
    } catch {
      // Supabase unavailable: gallery and shop fall back to the photos in /public/images.
    }
  }

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Services />
        <Process />
        <Rentals />
        <Gallery supabaseImages={galleryImages} />
        <Shop supabaseItems={shopItems} />
        <Testimonials />
        <Banner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
