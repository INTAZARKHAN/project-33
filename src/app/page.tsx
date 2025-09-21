export default function Home() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Welcome to <span className="text-blue-600">NeoVision</span>
        </h2>
        <p className="mt-4 text-gray-700">
          We sculpt avant-garde solutions where creativity fuses with
          technology, engineering seamless experiences that endure.
        </p>
      </div>
      <div>
        <img
          src="https://via.placeholder.com/400x300"
          alt="NeoVision showcase"
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
}
