import React, { useState } from 'react';
import { Country, Duration, HousingType, TransportationMode, Language, UserFormData } from '../types';
import { translations } from '../translations';

interface Props {
  onSubmit: (data: UserFormData) => void;
  language: Language;
}

export const FormView: React.FC<Props> = ({ onSubmit, language }) => {
  const t = translations[language];
  
  const [formData, setFormData] = useState<UserFormData>({
    country: Country.US,
    language: language, // Initialize with prop
    zipCode: '',
    housingType: HousingType.HOUSE,
    transportation: TransportationMode.VEHICLE,
    hazards: [],
    householdMembers: { adults: 1, children: 0, seniors: 0 },
    disabilities: [],
    hasPets: false,
    petDetails: '',
    duration: Duration.DAYS_3,
    storageConstraint: 'Moderate space'
  });

  const [error, setError] = useState<string | null>(null);

  const handleHazardChange = (hazard: string) => {
    setFormData(prev => ({
      ...prev,
      hazards: prev.hazards.includes(hazard)
        ? prev.hazards.filter(h => h !== hazard)
        : [...prev.hazards, hazard]
    }));
  };

  const handleDisabilityChange = (item: string) => {
    setFormData(prev => ({
      ...prev,
      disabilities: prev.disabilities.includes(item)
        ? prev.disabilities.filter(d => d !== item)
        : [...prev.disabilities, item]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.country === Country.OTHER) return; 
    if (!formData.zipCode.trim()) {
      setError(t.errorZip);
      return;
    }
    onSubmit(formData);
  };

  // Translation Mappings
  const hazardKeys: {[key: string]: string} = {
    'Wildfire': 'hazardWildfire',
    'Flood': 'hazardFlood',
    'Hurricane/Storm': 'hazardStorm',
    'Earthquake': 'hazardEarthquake',
    'Extreme Heat': 'hazardHeat',
    'Extreme Cold': 'hazardCold'
  };

  const needKeys: {[key: string]: string} = {
    'Mobility (wheelchair, walker, etc.)': 'needMobility',
    'Vision / Low Vision': 'needVision',
    'Hearing / Deaf': 'needHearing',
    'Cognitive / Neurodivergent': 'needCognitive',
    'Chronic Condition (Requires daily meds)': 'needMeds',
    'Powered Medical Device': 'needDevice'
  };

  const housingMap: {[key: string]: string} = {
    [HousingType.APARTMENT]: 'optApartment',
    [HousingType.HOUSE]: 'optHouse',
    [HousingType.RURAL]: 'optRural',
    [HousingType.OTHER]: 'optHousingOther',
  };

  const transportMap: {[key: string]: string} = {
    [TransportationMode.VEHICLE]: 'optVehicle',
    [TransportationMode.PUBLIC]: 'optPublic',
  };

  const durationMap: {[key: string]: string} = {
    [Duration.DAYS_3]: 'opt3Days',
    [Duration.DAYS_5]: 'opt5Days',
    [Duration.DAYS_7]: 'opt7Days',
  };

  const countryMap: {[key: string]: string} = {
    [Country.US]: 'countryUS',
    [Country.CA]: 'countryCA',
    [Country.OTHER]: 'countryOther',
  };

  if (formData.country === Country.OTHER) {
    return (
      <div className="text-center py-10 space-y-6 max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Location Not Supported</h2>
        <p className="text-slate-600 dark:text-slate-400">
          Currently, this tool is optimized only for United States and Canadian guidance to ensure accuracy.
        </p>
        <button 
          onClick={() => setFormData(prev => ({ ...prev, country: Country.US }))}
          className="text-blue-700 dark:text-blue-400 underline font-medium hover:text-blue-900 dark:hover:text-blue-300"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10 max-w-2xl mx-auto pb-12">
      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 transition-colors">{t.sectionLocation}</h2>
        <p className="text-slate-600 dark:text-slate-400 transition-colors">{t.sectionLocationDesc}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="country" className="block font-medium text-slate-700 dark:text-slate-300">{t.labelCountry}</label>
          <select
            id="country"
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value as Country })}
            className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
          >
            {Object.values(Country).map(c => (
              <option key={c} value={c}>{(t as any)[countryMap[c]] || c}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="zip" className="block font-medium text-slate-700 dark:text-slate-300">{t.labelZip}</label>
          <input
            id="zip"
            type="text"
            placeholder={t.placeholderZip}
            value={formData.zipCode}
            onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
            className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4 pt-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 transition-colors">{t.sectionLiving}</h2>
        <p className="text-slate-600 dark:text-slate-400 transition-colors">{t.sectionLivingDesc}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="housing" className="block font-medium text-slate-700 dark:text-slate-300">{t.labelHousing}</label>
          <select
            id="housing"
            value={formData.housingType}
            onChange={(e) => setFormData({ ...formData, housingType: e.target.value as HousingType })}
            className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
          >
            {Object.values(HousingType).map(item => (
              <option key={item} value={item}>{(t as any)[housingMap[item]] || item}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="transport" className="block font-medium text-slate-700 dark:text-slate-300">{t.labelTransport}</label>
          <select
            id="transport"
            value={formData.transportation}
            onChange={(e) => setFormData({ ...formData, transportation: e.target.value as TransportationMode })}
            className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
          >
             {Object.values(TransportationMode).map(item => (
               <option key={item} value={item}>{(t as any)[transportMap[item]] || item}</option>
             ))}
          </select>
        </div>
      </div>

      <div className="space-y-2 pt-4">
        <label className="block font-medium text-slate-700 dark:text-slate-300">{t.sectionHazards}</label>
        <div className="grid grid-cols-2 gap-3">
          {Object.keys(hazardKeys).map((hazard) => (
            <label key={hazard} className="flex items-center space-x-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={formData.hazards.includes(hazard)}
                onChange={() => handleHazardChange(hazard)}
                className="w-5 h-5 text-blue-600 border-slate-300 dark:border-slate-600 dark:bg-slate-700 rounded focus:ring-blue-500"
              />
              <span className="text-slate-700 dark:text-slate-300">
                {(t as any)[hazardKeys[hazard]] || hazard}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4 pt-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 transition-colors">{t.sectionHousehold}</h2>
        <p className="text-slate-600 dark:text-slate-400 transition-colors">{t.sectionHouseholdDesc}</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: t.labelAdults, key: 'adults' as const },
          { label: t.labelChildren, key: 'children' as const },
          { label: t.labelSeniors, key: 'seniors' as const }
        ].map((field) => (
          <div key={field.key} className="space-y-1">
            <label htmlFor={field.key} className="block text-sm font-medium text-slate-700 dark:text-slate-300">{field.label}</label>
            <input
              id={field.key}
              type="number"
              min="0"
              value={formData.householdMembers[field.key]}
              onChange={(e) => setFormData({
                ...formData,
                householdMembers: { ...formData.householdMembers, [field.key]: parseInt(e.target.value) || 0 }
              })}
              className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
            />
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <label className="block font-medium text-slate-700 dark:text-slate-300">{t.sectionHealth}</label>
        <div className="space-y-2">
          {Object.keys(needKeys).map((item) => (
            <label key={item} className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.disabilities.includes(item)}
                onChange={() => handleDisabilityChange(item)}
                className="w-5 h-5 text-blue-600 border-slate-300 dark:border-slate-600 dark:bg-slate-700 rounded focus:ring-blue-500"
              />
              <span className="text-slate-700 dark:text-slate-300">
                {(t as any)[needKeys[item]] || item}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg transition-colors">
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={formData.hasPets}
            onChange={(e) => setFormData({ ...formData, hasPets: e.target.checked })}
            className="w-5 h-5 text-blue-600 border-slate-300 dark:border-slate-600 dark:bg-slate-700 rounded focus:ring-blue-500"
          />
          <span className="font-medium text-slate-700 dark:text-slate-300">{t.labelPets}</span>
        </label>
        
        {formData.hasPets && (
          <div className="pl-8 animate-fade-in">
            <label htmlFor="pets" className="block text-sm text-slate-600 dark:text-slate-400 mb-1">{t.labelPetDetails}</label>
            <input
              id="pets"
              type="text"
              value={formData.petDetails}
              onChange={(e) => setFormData({ ...formData, petDetails: e.target.value })}
              className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
            />
          </div>
        )}
      </div>

       <div className="space-y-2">
          <label htmlFor="duration" className="block font-medium text-slate-700 dark:text-slate-300">{t.labelDuration}</label>
          <select
            id="duration"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value as Duration })}
            className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
          >
            {Object.values(Duration).map(d => (
              <option key={d} value={d}>{(t as any)[durationMap[d]] || d}</option>
            ))}
          </select>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 p-3 rounded-lg border border-red-200 dark:border-red-800 transition-colors">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold text-lg py-4 rounded-lg shadow transition-colors focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900 focus:outline-none"
      >
        {t.btnGenerate}
      </button>
    </form>
  );
};