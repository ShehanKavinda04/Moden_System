
import React from "react";

export default function ModelProfilePage() {
  const reviews = [
    {
      name: "Mark Edward",
      comment: "This is the best white t-shirt out there",
      stars: 4,
    },
    {
      name: "Blake Reid",
      comment: "Adds the perfect variety to my wardrobe",
      stars: 5,
    },
    {
      name: "Ben Russell",
      comment: "All good things come in 6 Packs",
      stars: 4,
    },
    {
      name: "Emily Salerno",
      comment: "All good things come in 6 Packs",
      stars: 5,
    },
  ];

  return (
    <div className="p-6 md:p-10 bg-white min-h-screen space-y-10">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src="https://via.placeholder.com/150"
          alt="Model"
          className="w-40 h-40 object-cover rounded-md"
        />

        <div className="flex-1 space-y-4">
          <p className="text-sm leading-relaxed">
            Adriana is a Brazilian model, actress, and businesswoman. She was
            born in Salvador, Bahia, Brazil. Lima is primarily known for her
            work as one of the Victoria’s Secret Angels from 1999 to 2018.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam,
            ipsa.
          </p>
          <div className="flex gap-4">
            <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
              Booking
            </button>
            <button className="bg-orange-300 text-black px-4 py-2 rounded hover:bg-orange-400">
              Availability
            </button>
          </div>
        </div>
      </div>

      {/* Basic Info */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-semibold">Adriana Lima</h2>
        <div className="text-yellow-500 text-lg">☆☆☆☆☆</div>
        <p className="text-sm">Age: 20</p>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-full h-48 bg-gray-300 rounded-md"
          ></div>
        ))}
      </div>

      {/* Comment and Review */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
        {/* Comment form */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <img
              src="https://via.placeholder.com/80"
              className="w-16 h-16 rounded-full object-cover"
              alt="User"
            />
            <div>
              <p className="font-semibold">aaaaaaa</p>
              <div className="text-yellow-500">☆☆☆☆☆</div>
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Your comment</label>
            <textarea
              rows={4}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="your comment"
            ></textarea>
          </div>

          <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
            Submit
          </button>
        </div>

        {/* Customer Reviews */}
        <div className="space-y-4">
          {reviews.map((r, i) => (
            <div key={i} className="flex gap-4">
              <img
                src={`https://i.pravatar.cc/40?img=${i + 1}`}
                alt={r.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold">{r.name}</p>
                <div className="text-yellow-500 text-sm">
                  {"★".repeat(r.stars) + "☆".repeat(5 - r.stars)}
                </div>
                <p className="text-sm">{r.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
