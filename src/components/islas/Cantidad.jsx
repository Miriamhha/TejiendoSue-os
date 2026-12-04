import { useState } from "preact/hooks";

export default function Cantidad() {
  const [cantidad, setCantidad] = useState(1);

  return (
    <section class="mt-4 flex items-center gap-4">
      <button
        type="button"
        onClick={() => setCantidad(Math.max(1, cantidad - 1))}
        class="rounded-lg bg-[#75528d] px-4 py-2 font-bold text-white"
      >
        -
      </button>

      <span class="text-xl font-bold text-[#4c1d75]">
        {cantidad}
      </span>

      <button
        type="button"
        onClick={() => setCantidad(cantidad + 1)}
        class="rounded-lg bg-[#75528d] px-4 py-2 font-bold text-white"
      >
        +
      </button>
    </section>
  );
}
