import type { Province, Regency, District } from "../../types/region";

interface BreadcrumbProps {
  selectedProvince: number | null;
  selectedRegency: number | null;
  selectedDistrict: number | null;
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
}

export default function Breadcrumb({
  selectedProvince,
  selectedRegency,
  selectedDistrict,
  provinces,
  regencies,
  districts,
}: BreadcrumbProps) {
  const getProvinceName = () =>
    provinces.find((p) => p.id === selectedProvince)?.name;
  const getRegencyName = () =>
    regencies.find((r) => r.id === selectedRegency)?.name;
  const getDistrictName = () =>
    districts.find((d) => d.id === selectedDistrict)?.name;

  return (
    <div className="px-12 py-6 text-sm text-gray-400 border-b bg-white">
      <span className={selectedProvince ? "" : "text-gray-600 font-medium"}>
        Indonesia
      </span>

      {selectedProvince && (
        <>
          <span className="mx-2">&gt;</span>
          <span className={selectedRegency ? "" : "text-gray-600 font-medium"}>
            {getProvinceName()}
          </span>
        </>
      )}

      {selectedRegency && (
        <>
          <span className="mx-2">&gt;</span>
          <span className={selectedDistrict ? "" : "text-gray-600 font-medium"}>
            {getRegencyName()}
          </span>
        </>
      )}

      {selectedDistrict && (
        <>
          <span className="mx-2">&gt;</span>
          <span className="text-blue-500 font-semibold">
            {getDistrictName()}
          </span>
        </>
      )}
    </div>
  );
}
