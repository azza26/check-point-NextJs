
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      <Image
        src="/profile.jpg" // Remplacer par votre image réelle
        alt="Photo de profil"
        width={120}
        height={120}
        className="rounded-full mb-6"
      />
  <h1 className="text-4xl font-bold mb-2">Azza Elmhadhebi</h1>
      <h2 className="text-xl text-gray-600 mb-4">Développeur Web</h2>
      <p className="max-w-xl text-center mb-6">
        Passionné par le développement web moderne, j'utilise React, Next.js, Tailwind CSS et d'autres technologies pour créer des applications performantes et élégantes.
      </p>
      <div className="flex gap-4 flex-wrap justify-center">
        <span className="bg-gray-200 px-3 py-1 rounded">JavaScript</span>
        <span className="bg-gray-200 px-3 py-1 rounded">React</span>
        <span className="bg-gray-200 px-3 py-1 rounded">Next.js</span>
        <span className="bg-gray-200 px-3 py-1 rounded">Tailwind CSS</span>
        <span className="bg-gray-200 px-3 py-1 rounded">Node.js</span>
      </div>
    </main>
  );
}
