import type { LoaderFunctionArgs } from "react-router-dom";
import { useLoaderData } from "react-router-dom";
import { useState } from "react";
import type { LoaderData } from "./types/region";

// components
import ResetButton from "./components/ResetButton";
import Breadcrumb from "./components/breadcrumb";

// loader
export async function loader({}: LoaderFunctionArgs): Promise<LoaderData> {
  const response = await fetch("/data/indonesia_regions.json");

  if (!response.ok) {
    throw new Response("Failed to fetch data", {
      status: 500,
    });
  }

  return response.json();
}

export default function FilterPage() {
  const { provinces, regencies, districts } = useLoaderData() as LoaderData;

  const [selectedProvince, setSelectedProvince] = useState<number | null>(null);

  const [selectedRegency, setSelectedRegency] = useState<number | null>(null);

  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);

  const filteredRegencies = regencies.filter(
    (r) => r.province_id === selectedProvince,
  );

  const filteredDistricts = districts.filter(
    (d) => d.regency_id === selectedRegency,
  );

  const handleReset = () => {
    setSelectedProvince(null);
    setSelectedRegency(null);
    setSelectedDistrict(null);
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] text-gray-800">
      {/* SIDEBAR */}
      <aside className="w-[320px] bg-white border-r px-8 py-10 flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            <img
              src="/icons/globe-earth.png"
              alt="Province Icon"
              className="w-5 h-5 opacity-70"
            />
          </div>
          <h1 className="font-semibold text-lg">Frontend Assessment</h1>
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-3">
              FILTER WILAYAH
            </p>
          </div>

          {/* Province */}
          <div>
            <label className="text-xs font-semibold text-gray-400 block mb-2">
              PROVINSI
            </label>

            <div className="relative">
              <div className=" flex items-center gap-3 w-full px-4 py-3 border border-gray-200 rounded-full bg-gray-50 focus-within:ring-2 focus-within:ring-blue-200 transition">
                <img
                  src="/icons/map.png"
                  alt="Province Icon"
                  className="w-5 h-5 opacity-70"
                />

                <select
                  name="province"
                  className="flex-1 bg-transparent outline-none text-sm text-gray-700 cursor-pointer"
                  value={selectedProvince ?? ""}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    setSelectedProvince(value);
                    setSelectedRegency(null);
                    setSelectedDistrict(null);
                  }}
                >
                  <option value="">Pilih Provinsi</option>
                  {provinces.map((province) => (
                    <option key={province.id} value={province.id}>
                      {province.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Regency */}
          <div>
            <label className="text-xs font-semibold text-gray-400 block mb-2">
              KOTA/KABUPATEN
            </label>

            <div className="relative">
              <div className="flex items-center gap-3 w-full px-4 py-3 border border-gray-200 rounded-full bg-gray-50 focus-within:ring-2 focus-within:ring-blue-200 transition">
                <img
                  src="/icons/city.png"
                  alt="City Icon"
                  className="w-5 h-5 opacity-70"
                />
                <select
                  className="flex-1 bg-transparent outline-none text-sm text-gray-700 cursor-pointer"
                  value={selectedRegency ?? ""}
                  disabled={!selectedProvince}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    setSelectedRegency(value);
                    setSelectedDistrict(null);
                  }}
                >
                  <option value="">Pilih Kota</option>
                  {filteredRegencies.map((regency) => (
                    <option key={regency.id} value={regency.id}>
                      {regency.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          {/* District */}
          <div>
            <label className="text-xs font-semibold text-gray-400 block mb-2">
              KECAMATAN
            </label>

            <div className="relative">
              <div className="flex items-center gap-3 w-full px-4 py-3 border border-gray-200 rounded-full bg-gray-50 focus-within:ring-2 focus-within:ring-blue-200 transitiondisabled:opacity-60">
                <img
                  src="/icons/placeholder.png"
                  alt="District Icon"
                  className="w-5 h-5 opacity-70"
                />

                <select
                  className="flex-1 bg-transparent outline-none text-sm text-gray-700 cursor-pointer disabled:cursor-not-allowed"
                  value={selectedDistrict ?? ""}
                  disabled={!selectedRegency}
                  onChange={(e) => setSelectedDistrict(Number(e.target.value))}
                >
                  <option value="">Pilih Kecamatan</option>
                  {filteredDistricts.map((district) => (
                    <option key={district.id} value={district.id}>
                      {district.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <ResetButton onReset={handleReset} />
        </div>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 flex flex-col">
        {/* Breadcrumb */}
        <Breadcrumb
          selectedProvince={selectedProvince}
          selectedRegency={selectedRegency}
          selectedDistrict={selectedDistrict}
          provinces={provinces}
          regencies={regencies}
          districts={districts}
        />

        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-16">
          {selectedProvince && (
            <div>
              <p className="text-xs tracking-widest text-blue-400 mb-3">
                PROVINSI
              </p>
              <h1 className="text-6xl font-bold">
                {provinces.find((p) => p.id === selectedProvince)?.name}
              </h1>
            </div>
          )}

          {selectedRegency && (
            <div>
              <p className="text-xs tracking-widest text-blue-400 mb-3">
                KOTA / KABUPATEN
              </p>
              <h1 className="text-6xl font-bold">
                {regencies.find((r) => r.id === selectedRegency)?.name}
              </h1>
            </div>
          )}

          {selectedDistrict && (
            <div>
              <p className="text-xs tracking-widest text-blue-400 mb-3">
                KECAMATAN
              </p>
              <h1 className="text-6xl font-bold">
                {districts.find((d) => d.id === selectedDistrict)?.name}
              </h1>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export function ErrorBoundary() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white shadow-lg p-8 rounded text-center">
        <h1 className="text-xl font-bold text-red-600 mb-2">
          Failed to Load Data
        </h1>
        <p className="text-gray-600">
          Something went wrong while fetching region data.
        </p>
      </div>
    </div>
  );
}
