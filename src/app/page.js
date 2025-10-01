"use client"
import VideoPlayer from "./components/VideoPlayer";
import Dropdown from "./components/Dropdown";
import { useState } from "react";

export default function Home() {
  const lines = [
    {
      id: 'L1', time: '07:05', active: true, img: '/line1.png', product: [
        { productName: "Product 1", productimg: '/product1.png', metrics: [127, 3.2] },
        { productName: "Product 2", productimg: '/product2.png', metrics: [543, 53.1] },
      ]
    },
    { id: 'L2', time: 'off', active: false },
    {
      id: 'L3', time: '07:45', active: true, img: '/line2.png', product: [
        { productName: "Product 2", productimg: '/product2.png', metrics: [543, 53.1] },
      ]
    },
    { id: 'L4', time: 'off', active: false },
    { id: 'L5', time: 'off', active: false },
    { id: 'L6', time: 'off', active: false },
    {
      id: 'L7', time: '08:15', active: true, img: '/line3.png', product: [
        { productName: "Product 3", productimg: '/product2.png', metrics: [876, 23.4] },
        { productName: "Product 1", productimg: '/product1.png', metrics: [127, 3.2] },
        { productName: "Product 2", productimg: '/product2.png', metrics: [543, 53.1] },
      ]
    },
    { id: 'L8', time: 'off', active: false },
    { id: 'L9', time: 'off', active: false },
    { id: 'L10', time: 'off', active: false },
    { id: 'L11', time: 'off', active: false },
    { id: 'L12', time: 'off', active: false },
  ];

  const [selectedId, setSelectedId] = useState(null);
  const [onlyActive, setOnlyActive] = useState(false);

  // 🔥 filter lines here
  const visibleLines = onlyActive ? lines.filter(l => l.active) : lines;

  return (
    <main className="min-h-screen bg-white p-4">
      <div className="bg-yellow-400 text-center py-2 text-2xl font-bold mb-4">
        1. All Production Lines Information (GM)
        <button
          className="ml-4 px-2 py-1 bg-white text-black rounded"
          onClick={() => setOnlyActive(prev => !prev)}
        >
          {onlyActive ? "Show All" : "Show Active Only"} ▼
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {visibleLines.map((line) => (
          <ProductionLineCard
            key={line.id}
            line={line}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
          />
        ))}
      </div>
    </main>
  );
}

function ProductionLineCard({ line }) {
  const [selectedProduct, setSelectedProduct] = useState(line.product?.[0] || null);

  return (
    <div className="border-2 rounded-lg overflow-hidden h-80 flex flex-col bg-white">
      <div className="text-2xl font-bold text-center py-2 bg-yellow-400 text-black">
        {line.id} , {line.time}
      </div>
      <div className="grid grid-cols-4 grid-rows-2 gap-0 flex-1">
        {/* Big image */}
        <div className="col-span-1 row-span-2 flex items-center justify-center border-r">
          {line.active && line.img ? (
            <VideoPlayer className="object-cover w-full h-full" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl text-gray-400">
              Off
            </div>
          )}
        </div>
        {/* Dropdown */}
        <div className="col-start-2 row-start-1 flex items-center justify-center border-b border-l">
          {line.active && line.product ? (
            <Dropdown
              options={line.product}
              selected={selectedProduct}
              setSelected={setSelectedProduct}
            />
          ) : (
            "-"
          )}
        </div>
        {/* Metrics */}
        <div className="col-start-3 row-start-1 flex items-center justify-center border-b border-l">
          <span className="text-2xl font-bold">
            {selectedProduct ? selectedProduct.metrics[0] : "-"}
          </span>
        </div>
        <div className="col-start-4 row-start-1 flex items-center justify-center bg-gray-100 border-b border-l h-full">
          <span className="text-2xl font-bold">
            {selectedProduct ? selectedProduct.metrics[1] : "-"}
          </span>
        </div>
        {/* Empty second row */}
        <div className="col-start-2 row-start-2 bg-gray-100 border-t border-l h-full"></div>
        <div className="col-start-3 row-start-2 bg-gray-100 border-t border-l h-full"></div>
        <div className="col-start-4 row-start-2 bg-gray-100 border-t border-l h-full"></div>
      </div>
    </div>
  );
}
