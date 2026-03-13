import Image from "next/image";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <Image src="/profile.jpg" width={200} height={200} alt="profile" />

        <h1>Mohamed Amine</h1>

        <h2>Web Developer & Personal Trainer</h2>

        <p>
          Passionate about web development, UI design, and fitness coaching. I
          build modern websites and help people achieve their physical goals.
        </p>
      </section>
    </main>
  );
}
