import { HeartIcon, PlaneIcon, TicketsPlaneIcon } from "lucide-react";

export default function Page() {
  return (
    <div className="p-4">
      <p className="text-2xl">Cards</p>
      <br />
      <br />

      <div className="w-96 rounded-2xl border p-3">
        <div className="h-44 overflow-hidden rounded-2xl">
          <img
            src="/images/landscape.jpg"
            alt="/images/landscape.jpg"
            className="h-full w-full object-cover"
          />
        </div>
        <br />
        <div>
          <div>
            <p className="text-2xl font-semibold">San Francisco</p>
            <p className="text-sm">Premium Economy</p>
          </div>

          <div>
            <div className="inline-block">
              <TicketsPlaneIcon />
              <p className="inline-block">
                <span>from</span>
                &nbsp;
                <span className="font-semibold">$450</span>
              </p>
            </div>
            &nbsp;
            <div className="inline-block">
              <PlaneIcon />
              <p className="inline-block font-semibold">SFO</p>
            </div>
          </div>

          <div>
            <button className="w-80p rounded-2xl p-2">Search Flight</button>
            <button className="w-20p rounded-2xl">
              <HeartIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
