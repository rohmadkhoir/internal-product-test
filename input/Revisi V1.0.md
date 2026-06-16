# Revisi features v1.0

boleh dilakukan yang penting tidak merusak design system fontend kamu

semua kodingan yang aku kasih, tidak semata mata kamu copy paste, kamu sesuaikan dengan yang sekarang, agar frontend yang sekarang tidak rusak

# Owner Dashboard

frontend masih berantakan :   
dibagian sales card Deals Won, Win Rate, Average Project Value, New Clients (bln) : penuhin container dari kiri sampai kanan agar tidak ada bagian yang kosong  
dibagian Clients & Retention masih berantakan  
dibagian Delivery & Finance masi berantakan  
cari layout lain untuk Acquisition funnel, Forecast

saran untuk layout Acquisition funnel, Forecast, Clients & Retention, Delivery & Finance

**1\. Struktur Grid Utama**

* Bagilah area utama menjadi dua kolom utama (sekitar 45% kiri, 55% kanan) dengan celah (*gap*) yang proporsional.  
* Gunakan latar belakang abu-abu sangat terang (hampir putih) untuk seluruh kanvas dasbor.  
* Setiap kartu besar memiliki *border* abu-abu tipis dengan *border-radius* yang membulat (sekitar 8px \- 12px) dan *box-shadow* yang sangat halus (atau tanpa shadow).  
* **Aksen Visual:** Terapkan garis aksen warna (sekitar 4px) pada bagian atas (`border-top`) setiap kartu kontainer utama: Biru untuk kolom kiri, Kuning/Oranye untuk atas kanan, dan Abu-abu gelap untuk bawah kanan.

**2\. Detail Kolom Kiri: Acquisition Funnel (This Month)**

* **Aksen Atas:** Garis biru tebal.  
* **Metrik Atas:** Buat grid 2 baris. Baris pertama berisi 3 kartu ("New Inquiries" 110, "New Discovery" 38, "New Deals Won" 18 dengan ikon medali). Baris kedua berisi 1 kartu ("New Deals Won" 16 dengan ikon alat). Semua memiliki tren persentase hijau dengan panah ke atas.  
* **Grafik Bawah:** Implementasikan grafik batang horizontal.  
  * Sumbu Y: Gaming, Inquiries, Discovery, Deals Won.  
  * Batang grafik harus menggunakan palet warna spesifik: Biru (Inquiries & Gaming), Oranye/Kuning (Discovery), dan Hijau (Deals Won).  
  * Tampilkan nilai angka di ujung setiap batang.  
  * Sertakan legenda warna di bagian paling bawah.

**3\. Detail Kolom Kanan Atas: Forecast (Next 30 Days)**

* **Aksen Atas:** Garis oranye/kuning tebal.  
* **Konten:** Tata letak 3 kolom yang sejajar merata untuk "Won" ($85,500), "Weighted forecast" ($215,000), dan "Open pipeline" ($400,000).  
* Pastikan kesejajaran teks berada di tengah (*center-aligned*) untuk label dan nilainya.

**4\. Detail Kolom Kanan Bawah: Key Business Performance**

* **Aksen Atas:** Garis abu-abu gelap tebal.  
* **Sub-Bagian 1 (Clients & Retention):** Buat baris berisi 5 kartu metrik kecil yang sejajar merata.  
  * Setiap kartu berisi: Ikon abu-abu di bagian atas tengah, nilai utama (misal: 83%, 2, 4.4/5, dll.) di tengah (ukuran font besar dan bold), dan label teks kecil di bagian bawah.  
* **Sub-Bagian 2 (Delivery & Finance):** Sama seperti sub-bagian 1, buat baris berisi 5 kartu metrik kecil dengan struktur yang sama (ikon, nilai, label bawah) untuk metrik operasional dan keuangan.

**tambahkan filter date picker bulan tahun dibagain atas untuk filter all content**  
import {  
  addDays,  
  addMonths, endOfDay,  
  endOfMonth,  
  endOfWeek, format, isEqual,  
  isSameDay,  
  isSameMonth, isToday,  
  isValid,  
  isWithinInterval, parse, startOfDay,  
  startOfMonth,  
  startOfWeek, sub,  
  subDays, subHours, subMinutes,  
  subMonths,  
  subWeeks, subYears  
} from "date-fns";  
import React, { useEffect, useMemo, useRef, useState } from "react";  
import { Button } from "@/components/ui/button-1";  
import { Material } from "@/components/ui/material-1";  
import { Input } from "@/components/ui/input";  
import { Select } from "@/components/ui/select-1";  
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";  
import { useClickOutside } from "@/components/ui/use-click-outside";  
import clsx from "clsx";  
import { enUS } from "date-fns/locale";  
import { twMerge } from "tailwind-merge";

const ClockIcon \= () \=\> (  
  \<svg height="16" strokeLinejoin="round" viewBox="0 0 16 16" width="16"\>  
    \<path  
      fillRule="evenodd"  
      clipRule="evenodd"  
      d="M14.5 8C14.5 11.5899 11.5899 14.5 8 14.5C4.41015 14.5 1.5 11.5899 1.5 8C1.5 4.41015 4.41015 1.5 8 1.5C11.5899 1.5 14.5 4.41015 14.5 8ZM16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM8.75 4.75V4H7.25V4.75V7.875C7.25 8.18976 7.39819 8.48615 7.65 8.675L9.55 10.1L10.15 10.55L11.05 9.35L10.45 8.9L8.75 7.625V4.75Z"  
      className="fill-gray-1000"  
    /\>  
  \</svg\>  
);

const ArrowBottomIcon \= ({ className }: { className?: string }) \=\> (  
  \<svg  
    height="16"  
    strokeLinejoin="round"  
    viewBox="0 0 16 16"  
    width="16"  
    className={clsx("fill-gray-1000", className)}  
  \>  
    \<path  
      fillRule="evenodd"  
      clipRule="evenodd"  
      d="M14.0607 5.49999L13.5303 6.03032L8.7071 10.8535C8.31658 11.2441 7.68341 11.2441 7.29289 10.8535L2.46966 6.03032L1.93933 5.49999L2.99999 4.43933L3.53032 4.96966L7.99999 9.43933L12.4697 4.96966L13 4.43933L14.0607 5.49999Z"  
    /\>  
  \</svg\>  
);

const ArrowLeftIcon \= () \=\> (  
  \<svg  
    height="16"  
    strokeLinejoin="round"  
    viewBox="0 0 16 16"  
    width="16"  
  \>  
    \<path  
      fillRule="evenodd"  
      clipRule="evenodd"  
      d="M10.5 14.0607L9.96966 13.5303L5.14644 8.7071C4.75592 8.31658 4.75592 7.68341 5.14644 7.29289L9.96966 2.46966L10.5 1.93933L11.5607 2.99999L11.0303 3.53032L6.56065 7.99999L11.0303 12.4697L11.5607 13L10.5 14.0607Z"  
      className="fill-gray-700"  
    /\>  
  \</svg\>  
);

const ArrowRightIcon \= () \=\> (  
  \<svg  
    height="16"  
    strokeLinejoin="round"  
    viewBox="0 0 16 16"  
    width="16"  
  \>  
    \<path  
      fillRule="evenodd"  
      clipRule="evenodd"  
      d="M5.50001 1.93933L6.03034 2.46966L10.8536 7.29288C11.2441 7.68341 11.2441 8.31657 10.8536 8.7071L6.03034 13.5303L5.50001 14.0607L4.43935 13L4.96968 12.4697L9.43935 7.99999L4.96968 3.53032L4.43935 2.99999L5.50001 1.93933Z"  
      className="fill-gray-700"  
    /\>  
  \</svg\>  
);

const CalendarIcon \= () \=\> (  
  \<svg  
    height="16"  
    strokeLinejoin="round"  
    viewBox="0 0 16 16"  
    width="16"  
  \>  
    \<path  
      fillRule="evenodd"  
      clipRule="evenodd"  
      d="M5.5 0.5V1.25V2H10.5V1.25V0.5H12V1.25V2H14H15.5V3.5V13.5C15.5 14.8807 14.3807 16 13 16H3C1.61929 16 0.5 14.8807 0.5 13.5V3.5V2H2H4V1.25V0.5H5.5ZM2 3.5H14V6H2V3.5ZM2 7.5V13.5C2 14.0523 2.44772 14.5 3 14.5H13C13.5523 14.5 14 14.0523 14 13.5V7.5H2Z"  
    /\>  
  \</svg\>  
);

const ClearIcon \= () \=\> (  
  \<svg  
    height="16"  
    strokeLinejoin="round"  
    viewBox="0 0 16 16"  
    width="16"  
  \>  
    \<path  
      fillRule="evenodd"  
      clipRule="evenodd"  
      d="M12.4697 13.5303L13 14.0607L14.0607 13L13.5303 12.4697L9.06065 7.99999L13.5303 3.53032L14.0607 2.99999L13 1.93933L12.4697 2.46966L7.99999 6.93933L3.53032 2.46966L2.99999 1.93933L1.93933 2.99999L2.46966 3.53032L6.93933 7.99999L2.46966 12.4697L1.93933 13L2.99999 14.0607L3.53032 13.5303L7.99999 9.06065L12.4697 13.5303Z"  
    /\>  
  \</svg\>  
);

const parseRelativeDate \= (input: string) \=\> {  
  const regex \= /(\\d+)\\s\*(day|week|month|year|hour)s?/i;  
  const match \= input.match(regex);

  if (\!match) {  
    return null;  
  }

  const value \= parseInt(match\[1\]);  
  const unit \= match\[2\].toLowerCase() \+ "s";

  const now \= new Date();  
  const start \= startOfDay(sub(now, { \[unit\]: value }));  
  const end \= endOfDay(now);

  return {  
    \[input\]: { text: input, start, end }  
  };  
};

const parseFixedRange \= (input: string) \=\> {  
  const rangePattern \= /(.+)\\s\*\[-–\]\\s\*(.+)/;

  const match \= input.match(rangePattern);  
  if (\!match) {  
    return parseExactDate(input);  
  }

  const \[, startStr, endStr\] \= match;  
  if (\!startStr || \!endStr) {  
    return null;  
  }

  const possibleFormats \= \["d MMM yyyy", "d MMM", "yyyy-MM-dd"\];

  for (const format of possibleFormats) {  
    const now \= new Date();  
    const year \= now.getFullYear();

    const start \= parse(startStr, format, now, { locale: enUS });  
    const end \= parse(endStr, format, now, { locale: enUS });

    const finalStart \= isValid(start) ? startOfDay(start) : null;  
    const finalEnd \= isValid(end) ? endOfDay(end) : null;

    if (finalStart && finalEnd) {  
      if (format \=== "d MMM") {  
        finalStart.setFullYear(year);  
        finalEnd.setFullYear(year);  
      }  
      return {  
        \[input\]: { text: input, start: finalStart, end: finalEnd }  
      };  
    }  
  }

  return null;  
};

const parseExactDate \= (input: string) \=\> {  
  const now \= new Date();  
  const currentYear \= now.getFullYear();

  const dateFormats \= \["d MMM yyyy", "d MMM", "yyyy-MM-dd"\];

  for (const format of dateFormats) {  
    let date \= parse(input.trim(), format, now, { locale: enUS });

    if (isValid(date)) {  
      if (format \=== "d MMM") {  
        date.setFullYear(currentYear);  
      }

      return {  
        \[input\]: {  
          text: input,  
          start: startOfDay(date),  
          end: endOfDay(date)  
        }  
      };  
    }  
  }

  return null;  
};

const parseDateInput \= (input: string) \=\> {  
  const relative \= parseRelativeDate(input);  
  if (relative) return relative;

  const fixedRange \= parseFixedRange(input);  
  if (fixedRange) return fixedRange;

  const exact \= parseExactDate(input);  
  if (exact) return exact;

  return null;  
};

const filterPresets \= (obj: Record\<string, any\>, search: string) \=\> {  
  if (\!search) {  
    return obj;  
  }

  const searchWords \= search.toLowerCase().split("-").filter(Boolean);

  const filtered \= Object.fromEntries(  
    Object.entries(obj).filter((\[\_, value\]) \=\> {  
      const keyLower \= value.text.toLowerCase();  
      return searchWords.every(word \=\> keyLower.includes(word));  
    })  
  );

  if (Object.entries(filtered).length \> 0\) {  
    return filtered;  
  }

  const parsed \= parseDateInput(search);  
  if (parsed) {  
    return parsed;  
  }

  const numberMatch \= search.match(/\\d+/);  
  if (\!numberMatch) {  
    return {};  
  }

  const n \= parseInt(numberMatch\[0\], 10);  
  const now \= new Date();

  return {  
    \[\`last-${n}-days\`\]: {  
      text: \`Last ${n} Days\`,  
      start: startOfDay(subDays(now, n)),  
      end: endOfDay(now)  
    },  
    \[\`last-${n}-weeks\`\]: {  
      text: \`Last ${n} Weeks\`,  
      start: startOfDay(subWeeks(now, n)),  
      end: endOfDay(now)  
    },  
    \[\`last-${n}-months\`\]: {  
      text: \`Last ${n} Months\`,  
      start: startOfDay(subMonths(now, n)),  
      end: endOfDay(now)  
    },  
    \[\`last-${n}-years\`\]: {  
      text: \`Last ${n} Years\`,  
      start: startOfDay(subYears(now, n)),  
      end: endOfDay(now)  
    }  
  };  
};

const formatDateRange \= (start: Date, end: Date, timezone: string) \=\> {  
  const isStartMidnight \= isEqual(start, startOfDay(start));  
  const isEndEOD \= isEqual(end, endOfDay(end));  
  const sameDay \= isSameDay(start, end);

  const formatSingle \= (date: Date) \=\>  
    formatInTimeZone(  
      date,  
      timezone,  
      isStartMidnight ? "EEE, MMM d" : "EEE, MMM d, HH:mm"  
    );

  const formatMonth \= (date: Date) \=\> formatInTimeZone(date, timezone, "MMM");  
  const formatDay \= (date: Date) \=\> formatInTimeZone(date, timezone, "d");  
  const formatYear \= (date: Date) \=\> formatInTimeZone(date, timezone, "yy");

  const formatDateWithTimeIfNeeded \= (date: Date, showTime: boolean) \=\>  
    formatInTimeZone(date, timezone, showTime ? "MMM d, HH:mm" : "MMM d");

  if (sameDay) {  
    return formatSingle(start);  
  }

  const sameMonth \= formatMonth(start) \=== formatMonth(end) && formatYear(start) \=== formatYear(end);  
  const sameYear \= formatYear(start) \=== formatYear(end);

  const startHasTime \= \!isStartMidnight;  
  const endHasTime \= \!isEndEOD;

  if (startHasTime || endHasTime) {  
    const startFormatted \= formatDateWithTimeIfNeeded(start, startHasTime);  
    const endFormatted \= formatDateWithTimeIfNeeded(end, endHasTime);  
    return \`${startFormatted} \- ${endFormatted}\`;  
  }

  if (sameMonth) {  
    return \`${formatMonth(start)} ${formatDay(start)} \- ${formatDay(end)}\`;  
  }

  if (sameYear) {  
    return \`${formatMonth(start)} ${formatDay(start)} \- ${formatMonth(end)} ${formatDay(end)}\`;  
  }

  return \`${formatMonth(start)} ${formatDay(start)} '${formatYear(start)} \- ${formatMonth(end)} ${formatDay(end)} '${formatYear(end)}\`;  
};

const typeRelativeTimes \= \[  
  {  
    text: "45m",  
    start: subMinutes(new Date(), 45),  
    end: new Date()  
  },  
  {  
    text: "12 hours",  
    start: subHours(new Date(), 12),  
    end: new Date()  
  },  
  {  
    text: "10d",  
    start: startOfDay(subDays(new Date(), 10)),  
    end: endOfDay(new Date())  
  },  
  {  
    text: "2 weeks",  
    start: startOfDay(subWeeks(new Date(), 2)),  
    end: endOfDay(new Date())  
  },  
  {  
    text: "last month",  
    start: startOfDay(subMonths(new Date(), 1)),  
    end: endOfDay(new Date())  
  },  
  {  
    text: "yesterday",  
    start: startOfDay(subDays(new Date(), 1)),  
    end: endOfDay(subDays(new Date(), 1))  
  },  
  {  
    text: "today",  
    start: startOfDay(new Date()),  
    end: endOfDay(new Date())  
  }  
\];  
const typeFixedTimes \= \[  
  {  
    text: "Jan 1",  
    start: startOfDay(new Date(new Date().getFullYear(), 0, 1)),  
    end: endOfDay(new Date(new Date().getFullYear(), 0, 1))  
  },  
  {  
    text: "Jan 1 \- Jan 2",  
    start: startOfDay(new Date(new Date().getFullYear(), 0, 1)),  
    end: endOfDay(new Date(new Date().getFullYear(), 0, 2))  
  },  
  {  
    text: "1/1",  
    start: startOfDay(new Date(new Date().getFullYear(), 0, 1)),  
    end: endOfDay(new Date(new Date().getFullYear(), 0, 1))  
  },  
  {  
    text: "1/1 \- 1/2",  
    start: startOfDay(new Date(new Date().getFullYear(), 0, 1)),  
    end: endOfDay(new Date(new Date().getFullYear(), 0, 2))  
  }  
\];

interface CalendarComboboxProps {  
  stacked: boolean;  
  compact: boolean;  
  value: RangeValue | null;  
  onChange: (date: RangeValue | null) \=\> void;  
  presets: {  
    \[key: string\]: {  
      text: string;  
      start: Date;  
      end: Date;  
    };  
  };  
  presetIndex?: number;  
}

const CalendarCombobox \= ({  
  stacked,  
  compact,  
  value,  
  onChange,  
  presets,  
  presetIndex  
}: CalendarComboboxProps) \=\> {  
  const \[isOpen, setIsOpen\] \= useState\<boolean\>(false);  
  const \[inputValue, setInputValue\] \= useState\<string\>("");  
  const \[currentPreset, setCurrentPreset\] \= useState\<any | null\>(null);  
  const ref \= useRef\<HTMLDivElement\>(null);

  const onFocus \= () \=\> {  
    setIsOpen(true);  
  };

  const onChangeInputValue \= (value: string) \=\> {  
    setInputValue(value);  
  };

  const onClick \= (value: any) \=\> {  
    setInputValue(value.text);  
    setCurrentPreset(value);  
    onChange({ start: value.start, end: value.end });  
    setIsOpen(false);  
  };

  const filteredPresets \= filterPresets(presets, inputValue);

  useClickOutside(ref, () \=\> setIsOpen(false));

  useEffect(() \=\> {  
    const array \= Object.entries(presets);  
    if (presetIndex \!== undefined && presetIndex \>= 0 && presetIndex \< array.length) {  
      setInputValue(array\[presetIndex\]\[1\].text);  
      setCurrentPreset(array\[presetIndex\]\[1\]);  
      onChange({ start: array\[presetIndex\]\[1\].start, end: array\[presetIndex\]\[1\].end });  
    }  
  }, \[presetIndex\]);

  useEffect(() \=\> {  
    if (currentPreset) {  
      if (currentPreset.start \!== value?.start || currentPreset.end \!== value?.end) {  
        setCurrentPreset(null);  
        setInputValue("");  
      }  
    }  
  }, \[value\]);

  return (  
    \<div  
      ref={ref}  
      className={twMerge(clsx(  
        "inline-block text-sm font-sans",  
        compact ? "w-\[180px\] absolute left-\[38px\]" : "w-\[250px\] relative",  
        compact && \!isOpen && "pl-\[140px\]",  
        compact && (isOpen || (currentPreset && currentPreset?.start \=== value?.start && currentPreset?.end \=== value?.end)) && "pl-0"  
      ))}  
    \>  
      \<Input  
        prefix={compact ? undefined : \<ClockIcon /\>}  
        prefixStyling={"pl-2.5"}  
        suffix={\<ArrowBottomIcon className={clsx("duration-200", isOpen && "rotate-180")} /\>}  
        suffixStyling={clsx(  
          "cursor-pointer",  
          compact && \!isOpen && (\!currentPreset || (currentPreset?.start \!== value?.start && currentPreset?.end \!== value?.end)) && "w-10 \!px-0"  
        )}  
        placeholder="Select Period"  
        onFocus={onFocus}  
        value={inputValue}  
        onChange={onChangeInputValue}  
        wrapperClassName={clsx(  
          "hover:z-10",  
          stacked && \!compact && "rounded-b-none",  
          \!stacked && \!compact && "rounded-r-none",  
          compact && "rounded-l-none",  
          (isOpen || (compact && currentPreset && currentPreset?.start \=== value?.start && currentPreset?.end \=== value?.end)) && "z-10"  
        )}  
        className={clsx(  
          "pl-2 placeholder:\!text-gray-1000 placeholder:\!opacity-100",  
          compact && \!isOpen && (\!currentPreset || (currentPreset?.start \!== value?.start && currentPreset?.end \!== value?.end)) && "\!w-0 \!px-0"  
        )}  
      /\>  
      \<Material  
        type="menu"  
        className={clsx(  
          "absolute z-50 top-12 left-0",  
          compact ? "w-full" : "grid grid-cols-2 w-\[200%\]",  
          isOpen && "opacity-100",  
          \!isOpen && "opacity-0 pointer-events-none duration-200"  
        )}  
      \>  
        \<ul className="p-2 border-r border-r-gray-200"\>  
          {Object.entries(filteredPresets).length \> 0 ? Object.entries(filteredPresets).map((\[key, value\]) \=\> (  
            \<li  
              key={key}  
              className="flex items-center cursor-pointer px-2 w-full h-9 rounded-md hover:bg-gray-alpha-300 active:bg-gray-alpha-300 font-sans text-sm text-gray-1000"  
              onClick={() \=\> onClick(value)}  
            \>  
              {value.text}  
            \</li\>  
          )) : (  
            \<li  
              className="flex items-center cursor-pointer px-2 w-full h-9 rounded-md hover:bg-gray-alpha-300 active:bg-gray-alpha-300 font-sans text-sm text-gray-1000"\>  
              {inputValue}  
            \</li\>  
          )}  
        \</ul\>  
        {\!compact && (  
          \<div className="p-4 pr-\[30px\]"\>  
            \<div className="font-sans text-gray-900 text-sm"\>Type relative times\</div\>  
            \<div className="mt-2 flex flex-wrap gap-1"\>  
              {typeRelativeTimes.map((value) \=\> (  
                \<button  
                  key={value.text}  
                  className="font-mono text-\[13px\] text-gray-1000 px-1.5 h-5 inline-flex items-center bg-accents-2 border-none rounded cursor-pointer"  
                  onClick={() \=\> onClick(value)}  
                \>  
                  {value.text}  
                \</button\>  
              ))}  
            \</div\>  
            \<div className="font-sans text-gray-900 text-sm mt-4"\>Type fixed times\</div\>  
            \<div className="mt-2 flex flex-wrap gap-1"\>  
              {typeFixedTimes.map((value) \=\> (  
                \<button  
                  key={value.text}  
                  className="font-mono text-\[13px\] text-gray-1000 px-1.5 h-5 inline-flex items-center bg-accents-2 border-none rounded cursor-pointer"  
                \>  
                  {value.text}  
                \</button\>  
              ))}  
            \</div\>  
          \</div\>  
        )}  
      \</Material\>  
    \</div\>  
  );  
};

export interface RangeValue {  
  start: Date | null;  
  end: Date | null;  
}

interface CalendarProps {  
  allowClear?: boolean;  
  compact?: boolean;  
  isDocsPage?: boolean;  
  stacked?: boolean;  
  horizontalLayout?: boolean;  
  showTimeInput?: boolean;  
  popoverAlignment?: "start" | "center" | "end";  
  value: RangeValue | null;  
  onChange: (date: RangeValue | null) \=\> void;  
  presets?: {  
    \[key: string\]: {  
      text: string;  
      start: Date;  
      end: Date;  
    };  
  };  
  presetIndex?: number;  
  minValue?: Date;  
  maxValue?: Date;  
}

export const Calendar \= ({  
  allowClear \= false,  
  compact \= false,  
  isDocsPage \= false,  
  stacked \= false,  
  horizontalLayout \= false,  
  showTimeInput \= true,  
  popoverAlignment \= "start",  
  value,  
  onChange,  
  presets,  
  presetIndex,  
  minValue,  
  maxValue  
}: CalendarProps) \=\> {  
  const \[isOpen, setIsOpen\] \= useState\<boolean\>(false);  
  const \[currentDate, setCurrentDate\] \= useState\<Date\>(new Date());  
  const \[hoverDate, setHoverDate\] \= useState\<Date | null\>(null);  
  const \[isSelecting, setIsSelecting\] \= useState\<boolean\>(false);  
  const timezones \= useMemo(() \=\> (\[  
    {  
      value: "UTC",  
      label: "UTC"  
    },  
    {  
      value: Intl.DateTimeFormat().resolvedOptions().timeZone,  
      label: \`Local (${Intl.DateTimeFormat().resolvedOptions().timeZone})\`  
    }

  \]), \[\]);  
  const \[selectedTimezone, setSelectedTimezone\] \= useState(timezones\[1\].value);  
  const \[startDate, setStartDate\] \= useState\<string\>(formatInTimeZone(value?.start || new Date(), selectedTimezone, "MMM dd, yyyy"));  
  const \[startTime, setStartTime\] \= useState\<string\>(formatInTimeZone(startOfDay(value?.start || new Date()), selectedTimezone, "HH:mm"));  
  const \[endDate, setEndDate\] \= useState\<string\>(formatInTimeZone(value?.end || new Date(), selectedTimezone, "MMM dd, yyyy"));  
  const \[endTime, setEndTime\] \= useState\<string\>(formatInTimeZone(endOfDay(value?.end || new Date()), selectedTimezone, "HH:mm"));  
  const \[startDateError, setStartDateError\] \= useState\<boolean\>(false);  
  const \[startTimeError, setStartTimeError\] \= useState\<boolean\>(false);  
  const \[endDateError, setEndDateError\] \= useState\<boolean\>(false);  
  const \[endTimeError, setEndTimeError\] \= useState\<boolean\>(false);  
  const calendarRef \= useRef\<HTMLDivElement | null\>(null);

  useClickOutside(calendarRef, () \=\> setIsOpen(false));

  useEffect(() \=\> {  
    window.addEventListener("resize", () \=\> setIsOpen(false));  
    window.addEventListener("scroll", () \=\> setIsOpen(false));

    return () \=\> {  
      window.removeEventListener("resize", () \=\> setIsOpen(false));  
      window.removeEventListener("scroll", () \=\> setIsOpen(false));  
    };  
  }, \[\]);

  const prevMonth \= () \=\> setCurrentDate(subMonths(currentDate, 1));  
  const nextMonth \= () \=\> setCurrentDate(addMonths(currentDate, 1));

  const daysArray \= \[\];  
  let day \= startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 });  
  while (day \<= endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 })) {  
    daysArray.push(day);  
    day \= addDays(day, 1);  
  }

  const handleDateClick \= (day: Date) \=\> {  
    if (\!value?.start || (value.start && value.end)) {  
      onChange({ start: startOfDay(day), end: null });  
      setHoverDate(day);  
      setIsSelecting(true);  
    } else if (isSelecting) {  
      if (day \> value.start) {  
        onChange({ ...value, end: endOfDay(day) });  
      } else {  
        onChange({ start: startOfDay(day), end: endOfDay(value.start) });  
      }  
      setIsSelecting(false);  
      setHoverDate(null);  
      setIsOpen(false);  
    }  
  };

  const handleMouseEnter \= (day: Date) \=\> {  
    if (value?.start && \!value.end) {  
      setHoverDate(day);  
    }  
  };

  const onApply \= () \=\> {  
    const parsedStartDate \= parse(startDate, "MMM dd, yyyy", new Date());  
    const parsedStartTime \= parse(startTime || "", "HH:mm", new Date());  
    const parsedEndDate \= parse(endDate, "MMM dd, yyyy", new Date());  
    const parsedEndTime \= parse(endTime || "", "HH:mm", new Date());

    if (  
      parsedStartDate.toString() \=== "Invalid Date" ||  
      parsedStartTime.toString() \=== "Invalid Date" ||  
      parsedEndDate.toString() \=== "Invalid Date" ||  
      parsedEndTime.toString() \=== "Invalid Date"  
    ) {  
      setStartDateError(parsedStartDate.toString() \=== "Invalid Date");  
      setStartTimeError(parsedStartTime.toString() \=== "Invalid Date");  
      setEndDateError(parsedEndDate.toString() \=== "Invalid Date");  
      setEndTimeError(parsedEndTime.toString() \=== "Invalid Date");  
    } else {  
      setStartDateError(false);  
      setStartTimeError(false);  
      setEndDateError(false);  
      setEndTimeError(false);  
      const parsedStart \= parse(\`${startDate} ${startTime}\`, "MMM d, yyyy HH:mm", new Date());  
      const parsedEnd \= parse(\`${endDate} ${endTime}\`, "MMM d, yyyy HH:mm", new Date());  
      onChange({  
        start: fromZonedTime(parsedStart, selectedTimezone),  
        end: fromZonedTime(parsedEnd, selectedTimezone)  
      });  
    }  
  };

  useEffect(() \=\> {  
    setStartDate(formatInTimeZone(value?.start || new Date(), selectedTimezone, "MMM dd, yyyy"));  
    setStartTime(formatInTimeZone(value?.start || startOfDay(new Date()), selectedTimezone, "HH:mm"));  
    setEndDate(formatInTimeZone(value?.end || new Date(), selectedTimezone, "MMM dd, yyyy"));  
    setEndTime(formatInTimeZone(value?.end || endOfDay(new Date()), selectedTimezone, "HH:mm"));  
  }, \[isOpen, value\]);

  return (  
    \<div className="relative"\>  
      \<div className={clsx(  
        presets && "flex",  
        presets && stacked && "flex-col",  
        compact && "w-\[220px\]"  
      )}\>  
        {presets && (  
          \<div\>  
            \<CalendarCombobox  
              stacked={stacked}  
              compact={compact}  
              presets={presets}  
              value={value}  
              onChange={onChange}  
              presetIndex={presetIndex}  
            /\>  
          \</div\>  
        )}  
        \<div className="flex justify-between items-center"\>  
          \<div className="relative"\>  
            \<Button  
              className={clsx(  
                "\!justify-start focus:\!border-transparent focus:\!shadow-focus-input",  
                presets && \!stacked && \!compact && "rounded-l-none \-ml-\[1px\]",  
                presets && stacked && \!compact && "rounded-t-none \-mt-\[1px\]",  
                presets && compact && "rounded-r-none \-mr-\[1px\]",  
                compact ? "w-\[180px\] gap-1.5" : "w-\[250px\]"  
              )}  
              prefix={\<CalendarIcon /\>}  
              type="secondary"  
              onClick={() \=\> setIsOpen((prevState) \=\> \!prevState)}  
            \>  
              \<div className="truncate pr-4"\>  
                {value?.start && value?.end ?  
                  formatDateRange(value.start, value.end, selectedTimezone)  
                  : "Select Date Range"  
                }  
              \</div\>  
            \</Button\>  
            {value?.start && value?.end && (  
              \<Button  
                aria-label="Clear input value"  
                svgOnly  
                variant="unstyled"  
                className="absolute right-0 top-1/2 \-translate-y-1/2 fill-gray-700 hover:fill-gray-1000"  
                onClick={() \=\> onChange(null)}  
              \>  
                \<ClearIcon /\>  
              \</Button\>  
            )}  
          \</div\>  
        \</div\>  
      \</div\>  
      {isOpen && (  
        \<Material  
          ref={calendarRef}  
          type="menu"  
          className={twMerge(clsx(  
            "p-3 font-sans absolute top-12 z-10",  
            horizontalLayout ? "w-\[462px\]" : "w-\[280px\]",  
            presets && \!stacked && \!compact && "left-\[250px\]",  
            presets && stacked && "top-\[88px\]",  
            popoverAlignment \=== "center" && "left-\[125px\] \-translate-x-1/2",  
            popoverAlignment \=== "end" && "left-\[250px\] \-translate-x-full"  
          ))}  
        \>  
          \<div className={clsx(horizontalLayout && "flex gap-5")}\>  
            \<div\>  
              \<div className="flex justify-between items-center mb-3"\>  
                \<h2 className="text-sm text-gray-1000 font-medium"\>  
                  {formatInTimeZone(currentDate, selectedTimezone, "MMMM yyyy")}  
                \</h2\>  
                \<div className="flex gap-0.5"\>  
                  \<Button variant="unstyled" onClick={prevMonth}\>\<ArrowLeftIcon /\>\</Button\>  
                  \<Button variant="unstyled" onClick={nextMonth}\>\<ArrowRightIcon /\>\</Button\>  
                \</div\>  
              \</div\>  
              \<div className="grid grid-cols-7 text-center text-xs text-gray-900 uppercase mb-2"\>  
                \<div\>M\</div\>  
                \<div\>T\</div\>  
                \<div\>W\</div\>  
                \<div\>T\</div\>  
                \<div\>F\</div\>  
                \<div\>S\</div\>  
                \<div\>S\</div\>  
              \</div\>  
              \<div className="grid grid-cols-7 items-center gap-y-2"\>  
                {daysArray.map((day) \=\> {  
                  const isStart \= value?.start && isSameDay(day, value.start);  
                  const isEnd \= value?.end && isSameDay(day, value.end);  
                  const currentHover \= hoverDate && isSelecting && isSameDay(day, hoverDate);  
                  const isInRange \=  
                    value?.start &&  
                    ((value.end && isWithinInterval(day, { start: value.start, end: value.end })) ||  
                      (hoverDate && isWithinInterval(day, { start: value.start, end: hoverDate })));  
                  const isAllowedDate \= (minValue ? day \>= minValue : true) && (maxValue ? day \<= maxValue : true);

                  return (  
                    \<div  
                      key={day.toString()}  
                      className={clsx(  
                        "flex items-center justify-center text-sm text-center rounded transition",  
                        isSameMonth(day, currentDate) && isAllowedDate ? "bg-background-100 text-gray-1000" : "bg-background-100 text-gray-700",  
                        isInRange && \!isStart && \!isEnd && \!currentHover && "\!bg-accents-2 rounded-none",  
                        isAllowedDate ? "cursor-pointer" : "cursor-not-allowed"  
                      )}  
                      onMouseEnter={() \=\> isAllowedDate && handleMouseEnter(day)}  
                      onClick={() \=\> isAllowedDate && handleDateClick(day)}  
                    \>  
                      \<div className={clsx(  
                        "h-8 w-8 flex items-center justify-center rounded",  
                        (isStart || isEnd || currentHover) && isAllowedDate && " \!bg-gray-1000 \!text-background-100",  
                        \!isStart && \!isEnd && \!currentHover && \!isToday(day) && isAllowedDate && "hover:text-gray-1000 hover:border hover:border-gray-alpha-500",  
                        currentHover && isAllowedDate && " \!shadow-focus-calendar-date",  
                        isToday(day) && " \!bg-blue-900 \!text-background-100"  
                      )}\>  
                        {format(day, "d")}  
                      \</div\>  
                    \</div\>  
                  );  
                })}  
              \</div\>  
            \</div\>  
            \<div className={clsx(  
              "flex flex-col gap-2",  
              horizontalLayout ? "justify-between" : "mt-3 \-mx-3 px-3 pt-2.5 border-t border-gray-alpha-100"  
            )}\>  
              \<div className="flex flex-col gap-2"\>  
                \<div\>  
                  \<div className="text-\[13px\] text-gray-900 capitalize"\>Start\</div\>  
                  \<div className="grid grid-cols-3 gap-2 mt-1"\>  
                    \<div className={showTimeInput ? "col-span-2" : "col-span-3"}\>  
                      \<Input  
                        size="small"  
                        value={startDate}  
                        onChange={(value) \=\> setStartDate(value)}  
                        error={startDateError}  
                      /\>  
                    \</div\>  
                    {showTimeInput && (  
                      \<Input  
                        size="small"  
                        value={startTime}  
                        onChange={(value) \=\> setStartTime(value)}  
                        error={startTimeError}  
                      /\>  
                    )}  
                  \</div\>  
                \</div\>  
                \<div\>  
                  \<div className="text-\[13px\] text-gray-900 capitalize"\>End\</div\>  
                  \<div className="grid grid-cols-3 gap-2 mt-1"\>  
                    \<div className={showTimeInput ? "col-span-2" : "col-span-3"}\>  
                      \<Input  
                        size="small"  
                        value={endDate}  
                        onChange={(value) \=\> setEndDate(value)}  
                        error={endDateError}  
                      /\>  
                    \</div\>  
                    {showTimeInput && (  
                      \<Input  
                        size="small"  
                        value={endTime}  
                        onChange={(value) \=\> setEndTime(value)}  
                        error={endTimeError}  
                      /\>  
                    )}  
                  \</div\>  
                \</div\>  
              \</div\>  
              \<div className="flex flex-col gap-2"\>  
                \<div className="font-medium flex flex-col"\>  
                  \<Button  
                    type="secondary"  
                    size="small"  
                    suffix={\<span className="mt-1 text-xs"\>↵\</span\>}  
                    onClick={onApply}  
                  \>  
                    Apply  
                  \</Button\>  
                \</div\>  
                \<div className="w-fit self-center"\>  
                  \<Select  
                    size="xsmall"  
                    variant="ghost"  
                    options={timezones}  
                    value={selectedTimezone}  
                    onChange={(event) \=\> setSelectedTimezone(event.target.value)}  
                  /\>  
                \</div\>  
              \</div\>  
            \</div\>  
          \</div\>  
        \</Material\>  
      )}  
    \</div\>  
  );  
};

# CRM \- Contact

pada bagian list buat : 

Aku berikan kodingan, tiru bungkus tablenya, kolom checklist pada table, interaksi, button filter, sort, export, pagination

"use client";

import { useState, useEffect, useMemo } from "react";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

import { useTheme } from "next-themes";

import { Download, ChevronDown, X, Mail, Twitter, User } from "lucide-react";

export interface Contact {

  id: string;

  name: string;

  email: string;

  connectionStrength: "Very weak" | "Weak" | "Good" | "Very strong";

  twitterFollowers: number;

  description?: string;

}

interface ContactsTableProps {

  title?: string;

  contacts?: Contact\[\];

  onContactSelect?: (contactId: string) \=\> void;

  className?: string;

  enableAnimations?: boolean;

}

const defaultContacts: Contact\[\] \= \[

  {

    id: "1",

    name: "Pierre from Claap",

    email: "pierre@claap.io",

    connectionStrength: "Weak",

    twitterFollowers: 2400,

    description: "Tech entrepreneur and investor"

  },

  {

    id: "2",

    name: "HardwareSavvy",

    email: "hardwaresavvy+andr...",

    connectionStrength: "Very strong",

    twitterFollowers: 8900,

    description: "Hardware specialist"

  },

  {

    id: "3",

    name: "Voiceform",

    email: "harrison@voiceform.c...",

    connectionStrength: "Good",

    twitterFollowers: 5200,

    description: "Voice technology expert"

  },

  {

    id: "4",

    name: "Marketer Milk",

    email: "hi@marketmilk.com",

    connectionStrength: "Good",

    twitterFollowers: 6100,

    description: "Marketing strategist"

  },

  {

    id: "5",

    name: "Allen from CAST AI",

    email: "allen@mail.cast.ai",

    connectionStrength: "Weak",

    twitterFollowers: 3300,

    description: "AI infrastructure lead"

  },

  {

    id: "6",

    name: "Marija Krasnovskytė",

    email: "marija@cast.ai",

    connectionStrength: "Very weak",

    twitterFollowers: 1800,

    description: "Technical advisor"

  },

  {

    id: "7",

    name: "eryn@basistheory.com",

    email: "eryn@basistheory.com",

    connectionStrength: "Very weak",

    twitterFollowers: 2100,

    description: "Security specialist"

  },

  {

    id: "8",

    name: "Brad Patterson",

    email: "brad@basistheory.com",

    connectionStrength: "Good",

    twitterFollowers: 4500,

    description: "Product manager"

  },

  {

    id: "9",

    name: "Sarah Chen",

    email: "sarah.chen@techvault.com",

    connectionStrength: "Very strong",

    twitterFollowers: 12400,

    description: "CEO and founder"

  },

  {

    id: "10",

    name: "David Rodriguez",

    email: "david.rodriguez@innovate.io",

    connectionStrength: "Good",

    twitterFollowers: 7800,

    description: "Lead developer"

  },

  {

    id: "11",

    name: "Emily Watson",

    email: "emily.watson@future.co",

    connectionStrength: "Weak",

    twitterFollowers: 3900,

    description: "Marketing director"

  },

  {

    id: "12",

    name: "James Mitchell",

    email: "james@buildit.dev",

    connectionStrength: "Very strong",

    twitterFollowers: 9200,

    description: "Architect and advisor"

  },

  {

    id: "13",

    name: "Lisa Anderson",

    email: "lisa.anderson@ventures.com",

    connectionStrength: "Good",

    twitterFollowers: 5600,

    description: "Venture investor"

  },

  {

    id: "14",

    name: "Michael Zhang",

    email: "michael@cloudtech.ai",

    connectionStrength: "Weak",

    twitterFollowers: 4100,

    description: "Infrastructure engineer"

  },

  {

    id: "15",

    name: "Jennifer Lee",

    email: "jen@designsystem.io",

    connectionStrength: "Very strong",

    twitterFollowers: 11200,

    description: "Design system lead"

  },

  {

    id: "16",

    name: "Robert Chang",

    email: "robert.chang@quantify.co",

    connectionStrength: "Good",

    twitterFollowers: 6800,

    description: "Analytics expert"

  },

  {

    id: "17",

    name: "Amanda Pierce",

    email: "amanda@growthlab.com",

    connectionStrength: "Weak",

    twitterFollowers: 2900,

    description: "Growth consultant"

  },

  {

    id: "18",

    name: "Christopher Hayes",

    email: "chris.hayes@webscale.io",

    connectionStrength: "Very strong",

    twitterFollowers: 13500,

    description: "Platform engineer"

  },

  {

    id: "19",

    name: "Victoria Moore",

    email: "victoria@datasync.com",

    connectionStrength: "Good",

    twitterFollowers: 7100,

    description: "Data scientist"

  },

  {

    id: "20",

    name: "Nicholas Brown",

    email: "nick@apibase.dev",

    connectionStrength: "Very weak",

    twitterFollowers: 1500,

    description: "API developer"

  },

  {

    id: "21",

    name: "Rebecca Sullivan",

    email: "rebecca.s@innovationlab.io",

    connectionStrength: "Good",

    twitterFollowers: 8300,

    description: "Innovation strategist"

  },

  {

    id: "22",

    name: "Thomas Wright",

    email: "thomas@blockchain.tech",

    connectionStrength: "Weak",

    twitterFollowers: 3700,

    description: "Blockchain developer"

  },

  {

    id: "23",

    name: "Maria Garcia",

    email: "maria.garcia@futuretech.com",

    connectionStrength: "Very strong",

    twitterFollowers: 10800,

    description: "Tech evangelist"

  },

  {

    id: "24",

    name: "Daniel Park",

    email: "daniel@smartsolutions.ai",

    connectionStrength: "Good",

    twitterFollowers: 6400,

    description: "Solutions architect"

  },

  {

    id: "25",

    name: "Sophie Laurent",

    email: "sophie.laurent@design.co",

    connectionStrength: "Weak",

    twitterFollowers: 4200,

    description: "UX lead"

  }

\];

type SortField \= "name" | "connectionStrength" | "twitterFollowers";

type SortOrder \= "asc" | "desc";

export function ContactsTable({

  title \= "Person",

  contacts: initialContacts \= defaultContacts,

  onContactSelect,

  className \= "",

  enableAnimations \= true

}: ContactsTableProps \= {}) {

  const \[selectedContacts, setSelectedContacts\] \= useState\<string\[\]\>(\[\]);

  const \[mounted, setMounted\] \= useState(false);

  const \[currentPage, setCurrentPage\] \= useState(1);

  const \[sortField, setSortField\] \= useState\<SortField | null\>(null);

  const \[sortOrder, setSortOrder\] \= useState\<SortOrder\>("asc");

  const \[showSortMenu, setShowSortMenu\] \= useState(false);

  const \[showFilterMenu, setShowFilterMenu\] \= useState(false);

  const \[showExportMenu, setShowExportMenu\] \= useState(false);

  const \[filterStrength, setFilterStrength\] \= useState\<string | null\>(null);

  const \[selectedContactDetail, setSelectedContactDetail\] \= useState\<Contact | null\>(null);

  const shouldReduceMotion \= useReducedMotion();

  const { theme } \= useTheme();

  const isDark \= theme \=== "dark";

  const ITEMS\_PER\_PAGE \= 10;

  useEffect(() \=\> {

    setMounted(true);

  }, \[\]);

  const handleContactSelect \= (contactId: string) \=\> {

    setSelectedContacts(prev \=\> {

      if (prev.includes(contactId)) {

        return prev.filter(id \=\> id \!== contactId);

      } else {

        return \[...prev, contactId\];

      }

    });

    if (onContactSelect) {

      onContactSelect(contactId);

    }

  };

  const handleSelectAll \= () \=\> {

    if (selectedContacts.length \=== paginatedContacts.length) {

      setSelectedContacts(\[\]);

    } else {

      setSelectedContacts(paginatedContacts.map(c \=\> c.id));

    }

  };

  const handleSort \= (field: SortField) \=\> {

    if (sortField \=== field) {

      setSortOrder(sortOrder \=== "asc" ? "desc" : "asc");

    } else {

      setSortField(field);

      setSortOrder("asc");

    }

    setShowSortMenu(false);

    setCurrentPage(1);

  };

  const handleFilter \= (strength: string | null) \=\> {

    setFilterStrength(strength);

    setShowFilterMenu(false);

    setCurrentPage(1);

  };

  const sortedAndFilteredContacts \= useMemo(() \=\> {

    let filtered \= \[...initialContacts\];

    if (filterStrength) {

      filtered \= filtered.filter(c \=\> c.connectionStrength \=== filterStrength);

    }

    if (\!sortField) {

      return filtered;

    }

    const sorted \= filtered.sort((a, b) \=\> {

      let aVal: string | number \= a\[sortField\];

      let bVal: string | number \= b\[sortField\];

      if (sortField \=== "connectionStrength") {

        const strengthMap \= {

          "Very weak": 0,

          "Weak": 1,

          "Good": 2,

          "Very strong": 3

        };

        aVal \= strengthMap\[aVal as keyof typeof strengthMap\];

        bVal \= strengthMap\[bVal as keyof typeof strengthMap\];

      }

      if (aVal \< bVal) return sortOrder \=== "asc" ? \-1 : 1;

      if (aVal \> bVal) return sortOrder \=== "asc" ? 1 : \-1;

      return 0;

    });

    return sorted;

  }, \[initialContacts, sortField, sortOrder, filterStrength\]);

  const paginatedContacts \= useMemo(() \=\> {

    const startIdx \= (currentPage \- 1\) \* ITEMS\_PER\_PAGE;

    return sortedAndFilteredContacts.slice(startIdx, startIdx \+ ITEMS\_PER\_PAGE);

  }, \[sortedAndFilteredContacts, currentPage\]);

  const totalPages \= Math.ceil(sortedAndFilteredContacts.length / ITEMS\_PER\_PAGE);

  const getStrengthColor \= (strength: string) \=\> {

    if (\!mounted) {

      const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

        "Very weak": {

          bgColor: "bg-red-500/10",

          borderColor: "border-red-500/30",

          textColor: "text-red-400",

          dotColor: "bg-red-400"

        },

        "Weak": {

          bgColor: "bg-orange-500/10",

          borderColor: "border-orange-500/30",

          textColor: "text-orange-400",

          dotColor: "bg-orange-400"

        },

        "Good": {

          bgColor: "bg-blue-500/10",

          borderColor: "border-blue-500/30",

          textColor: "text-blue-400",

          dotColor: "bg-blue-400"

        },

        "Very strong": {

          bgColor: "bg-green-500/10",

          borderColor: "border-green-500/30",

          textColor: "text-green-400",

          dotColor: "bg-green-400"

        }

      };

      return strengthMap\[strength\];

    }

    const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

      "Very weak": {

        bgColor: isDark ? "bg-red-500/10" : "bg-red-50",

        borderColor: isDark ? "border-red-500/30" : "border-red-200",

        textColor: isDark ? "text-red-400" : "text-red-600",

        dotColor: isDark ? "bg-red-400" : "bg-red-600"

      },

      "Weak": {

        bgColor: isDark ? "bg-orange-500/10" : "bg-orange-50",

        borderColor: isDark ? "border-orange-500/30" : "border-orange-200",

        textColor: isDark ? "text-orange-400" : "text-orange-600",

        dotColor: isDark ? "bg-orange-400" : "bg-orange-600"

      },

      "Good": {

        bgColor: isDark ? "bg-blue-500/10" : "bg-blue-50",

        borderColor: isDark ? "border-blue-500/30" : "border-blue-200",

        textColor: isDark ? "text-blue-400" : "text-blue-600",

        dotColor: isDark ? "bg-blue-400" : "bg-blue-600"

      },

      "Very strong": {

        bgColor: isDark ? "bg-green-500/10" : "bg-green-50",

        borderColor: isDark ? "border-green-500/30" : "border-green-200",

        textColor: isDark ? "text-green-400" : "text-green-600",

        dotColor: isDark ? "bg-green-400" : "bg-green-600"

      }

    };

    return strengthMap\[strength\];

  };

  const exportToCSV \= () \=\> {

    const headers \= \["Name", "Email", "Connection Strength", "Twitter Followers", "Description"\];

    const rows \= sortedAndFilteredContacts.map(contact \=\> \[

      contact.name,

      contact.email,

      contact.connectionStrength,

      contact.twitterFollowers,

      contact.description || ""

    \]);

    const csvContent \= \[

      headers.join(","),

      ...rows.map(row \=\> row.map(cell \=\> \`"${String(cell).replace(/"/g, '""')}"\`).join(","))

    \].join("\\n");

    const blob \= new Blob(\[csvContent\], { type: "text/csv;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.csv\`;

    link.click();

  };

  const exportToJSON \= () \=\> {

    const jsonContent \= JSON.stringify(sortedAndFilteredContacts, null, 2);

    const blob \= new Blob(\[jsonContent\], { type: "application/json;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.json\`;

    link.click();

  };

  const shouldAnimate \= enableAnimations && \!shouldReduceMotion;

  const containerVariants \= {

    visible: {

      transition: {

        staggerChildren: 0.04,

        delayChildren: 0.1,

      },

    }

  };

  const rowVariants \= {

    hidden: { 

      opacity: 0, 

      y: 20,

      scale: 0.98,

      filter: "blur(4px)" 

    },

    visible: {

      opacity: 1,

      y: 0,

      scale: 1,

      filter: "blur(0px)",

      transition: {

        type: "spring",

        stiffness: 400,

        damping: 25,

        mass: 0.7,

      },

    },

    exit: {

      opacity: 0,

      y: \-10,

      transition: { duration: 0.2 }

    }

  };

  return (

    \<div className={\`w-full max-w-7xl mx-auto ${className}\`}\>

      \<div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"\>

        \<div className="flex items-center gap-2"\>

        \</div\>

        

        \<div className="flex items-center gap-2 flex-wrap"\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowFilterMenu(\!showFilterMenu)}

              className={\`px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md ${filterStrength ? 'ring-2 ring-primary/30' : ''}\`}

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M2 3H14M4 8H12M6 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

              \</svg\>

              Filter

              {filterStrength && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

            \</button\>

            

            {showFilterMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowFilterMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-44 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleFilter(null)}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${\!filterStrength ? 'bg-muted/30' : ''}\`}

                  \>

                    All Connections

                  \</button\>

                  \<div className="h-px bg-border/30 my-1" /\>

                  {\["Very strong", "Good", "Weak", "Very weak"\].map((strength) \=\> (

                    \<button

                      key={strength}

                      onClick={() \=\> handleFilter(strength)}

                      className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 ${filterStrength \=== strength ? 'bg-muted/30' : ''}\`}

                    \>

                      {strength}

                    \</button\>

                  ))}

                \</div\>

              \</\>

            )}

          \</div\>

          

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowSortMenu(\!showSortMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M3 6L6 3L9 6M6 3V13M13 10L10 13L7 10M10 13V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/\>

              \</svg\>

              Sort {sortField && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showSortMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowSortMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-48 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleSort("name")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "name" ? 'bg-muted/30' : ''}\`}

                  \>

                    Name {sortField \=== "name" && \`(${sortOrder \=== "asc" ? "A-Z" : "Z-A"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("connectionStrength")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "connectionStrength" ? 'bg-muted/30' : ''}\`}

                  \>

                    Connection {sortField \=== "connectionStrength" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("twitterFollowers")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "twitterFollowers" ? 'bg-muted/30' : ''}\`}

                  \>

                    Followers {sortField \=== "twitterFollowers" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowExportMenu(\!showExportMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<Download size={14} /\>

              Export

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showExportMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowExportMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-32 bg-background border border-border/50 shadow-lg rounded-md z-20"\>

                  \<button

                    onClick={() \=\> {

                      exportToCSV();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2"

                  \>

                    CSV

                  \</button\>

                  \<button

                    onClick={() \=\> {

                      exportToJSON();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 border-t border-border/30"

                  \>

                    JSON

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

        \</div\>

      \</div\>

      \<div className="bg-background border border-border/50 overflow-hidden rounded-lg relative"\>

        \<div className="overflow-x-auto"\>

          \<div className="min-w-\[1100px\]"\>

            \<div 

              className="px-3 py-3 text-xs font-medium text-muted-foreground/60 bg-muted/5 border-b border-border/30 text-left"

              style={{

                display: 'grid',

                gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                columnGap: '0px'

              }}

            \>

              \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                \<input 

                  type="checkbox" 

                  className="w-4 h-4 rounded border-border/40 cursor-pointer"

                  style={mounted ? {

                    accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                  } : {}}

                  checked={paginatedContacts.length \> 0 && selectedContacts.length \=== paginatedContacts.length}

                  onChange={handleSelectAll}

                /\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>{title}\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 8L6 5L10 9L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Connection Streng...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M2 2H4M2 8H6M2 14H8M10 2V14M14 4V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Twitter Follo...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M2 6L8 9L14 6" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>Email Addresses\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 3H13M3 8H13M3 13H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Description\</span\>

              \</div\>

              \<div className="flex items-center justify-center px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-30"\>

                  \<circle cx="8" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="13" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="3" cy="8" r="1" fill="currentColor"/\>

                \</svg\>

              \</div\>

            \</div\>

            \<AnimatePresence mode="wait"\>

              \<motion.div

                key={\`page-${currentPage}\`}

                variants={shouldAnimate ? containerVariants : {}}

                initial={shouldAnimate ? "hidden" : "visible"}

                animate="visible"

              \>

                {paginatedContacts.map((contact) \=\> (

                  \<motion.div key={contact.id} variants={shouldAnimate ? rowVariants : {}}\>

                    \<div

                      className={\`px-3 py-3.5 group relative transition-all duration-150 border-b border-border/20 ${

                        selectedContacts.includes(contact.id)

                          ? "bg-muted/30" 

                          : "bg-muted/5 hover:bg-muted/20"

                      }\`}

                      style={{

                        display: 'grid',

                        gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                        columnGap: '0px',

                        alignItems: 'center'

                      }}

                    \>

                      \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                        \<input 

                          type="checkbox" 

                          className="w-4 h-4 rounded border-border/40 cursor-pointer"

                          style={mounted ? {

                            accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                          } : {}}

                          checked={selectedContacts.includes(contact.id)}

                          onChange={() \=\> handleContactSelect(contact.id)}

                        /\>

                      \</div\>

                      \<div className="flex items-center gap-2 min-w-0 border-r border-border/20 px-3"\>

                        \<div className="inline-flex items-center gap-2 px-2 py-1 bg-muted/30 rounded-full"\>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-50 flex-shrink-0"\>

                            \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                            \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                          \</svg\>

                          \<div className="min-w-0"\>

                            \<div className="text-sm text-foreground truncate"\>{contact.name}\</div\>

                          \</div\>

                        \</div\>

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        {(() \=\> {

                          const { bgColor, textColor, dotColor } \= getStrengthColor(contact.connectionStrength);

                          return (

                            \<div className={\`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium ${bgColor} ${textColor} rounded-md\`}\>

                              {contact.connectionStrength \=== "Very strong" ? (

                                \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                  \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                                \</svg\>

                              ) : (

                                \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                              )}

                              {contact.connectionStrength}

                            \</div\>

                          );

                        })()}

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        \<span className="text-sm text-foreground/80"\>

                          {contact.twitterFollowers.toLocaleString()}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<a 

                          href={\`mailto:${contact.email}\`}

                          className="text-sm text-blue-500 hover:text-blue-600 truncate"

                          onClick={(e) \=\> e.stopPropagation()}

                        \>

                          {contact.email}

                        \</a\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<span className="text-sm text-muted-foreground/80 truncate"\>

                          {contact.description || "—"}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center justify-center px-3"\>

                        \<button

                          onClick={() \=\> setSelectedContactDetail(contact)}

                          className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity cursor-pointer"

                        \>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                            \<circle cx="8" cy="3" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="8" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="13" r="1.5" fill="currentColor"/\>

                          \</svg\>

                        \</button\>

                      \</div\>

                    \</div\>

                  \</motion.div\>

                ))}

              \</motion.div\>

            \</AnimatePresence\>

          \</div\>

        \</div\>

        \<AnimatePresence\>

          {selectedContactDetail && (

            \<motion.div

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              transition={{ duration: 0.2 }}

              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center z-10"

              onClick={() \=\> setSelectedContactDetail(null)}

            \>

              \<motion.div

                initial={{ scale: 0.8, opacity: 0, y: 20 }}

                animate={{ scale: 1, opacity: 1, y: 0 }}

                exit={{ scale: 0.8, opacity: 0, y: 20 }}

                transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}

                className="bg-card border border-border rounded-xl p-6 mx-6 shadow-lg relative max-w-md w-full"

                onClick={(e) \=\> e.stopPropagation()}

              \>

                \<button

                  onClick={() \=\> setSelectedContactDetail(null)}

                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-muted/50 hover:bg-muted/70 flex items-center justify-center transition-colors"

                \>

                  \<X className="w-3 h-3 text-muted-foreground" /\>

                \</button\>

                \<div className="space-y-4"\>

                  \<div className="flex items-center gap-3"\>

                    \<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"\>

                      \<User className="w-6 h-6 text-primary" /\>

                    \</div\>

                    \<div\>

                      \<h3 className="text-lg font-semibold text-foreground"\>

                        {selectedContactDetail.name}

                      \</h3\>

                      {(() \=\> {

                        const { bgColor, textColor, dotColor } \= getStrengthColor(selectedContactDetail.connectionStrength);

                        return (

                          \<div className={\`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${bgColor} ${textColor} rounded-md mt-1\`}\>

                            {selectedContactDetail.connectionStrength \=== "Very strong" ? (

                              \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                              \</svg\>

                            ) : (

                              \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                            )}

                            {selectedContactDetail.connectionStrength}

                          \</div\>

                        );

                      })()}

                    \</div\>

                  \</div\>

                  \<div className="space-y-3"\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Mail className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Email\</span\>

                      \</div\>

                      \<a 

                        href={\`mailto:${selectedContactDetail.email}\`}

                        className="text-sm text-blue-500 hover:text-blue-600"

                      \>

                        {selectedContactDetail.email}

                      \</a\>

                    \</div\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Twitter className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Twitter Followers\</span\>

                      \</div\>

                      \<p className="text-sm font-medium text-foreground"\>

                        {selectedContactDetail.twitterFollowers.toLocaleString()}

                      \</p\>

                    \</div\>

                    {selectedContactDetail.description && (

                      \<div\>

                        \<div className="flex items-center gap-1.5 mb-1"\>

                          \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Description\</span\>

                        \</div\>

                        \<p className="text-sm text-muted-foreground"\>

                          {selectedContactDetail.description}

                        \</p\>

                      \</div\>

                    )}

                  \</div\>

                  \<div className="pt-3 border-t border-border/50"\>

                    \<motion.button

                      whileHover={{ scale: 1.02 }}

                      whileTap={{ scale: 0.98 }}

                      className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-medium transition-colors"

                      onClick={() \=\> {

                        window.location.href \= \`mailto:${selectedContactDetail.email}\`;

                      }}

                    \>

                      Send Email

                    \</motion.button\>

                  \</div\>

                \</div\>

              \</motion.div\>

            \</motion.div\>

          )}

        \</AnimatePresence\>

      \</div\>

      {totalPages \> 1 && (

        \<div className="mt-4 flex items-center justify-between px-2"\>

          \<div className="text-xs text-muted-foreground/70"\>

            Page {currentPage} of {totalPages} • {sortedAndFilteredContacts.length} contacts

          \</div\>

          

          \<div className="flex gap-1.5"\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.max(1, prev \- 1))}

              disabled={currentPage \=== 1}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Previous

            \</button\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.min(totalPages, prev \+ 1))}

              disabled={currentPage \=== totalPages}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Next

            \</button\>

          \</div\>

        \</div\>

      )}

    \</div\>

  );

}

# CRM \- Product

belum ada untuk crud kategori

pada bagian list buat : 

Aku berikan kodingan, tiru bungkus tablenya, kolom checklist pada table, interaksi, button filter, sort, export, pagination

"use client";

import { useState, useEffect, useMemo } from "react";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

import { useTheme } from "next-themes";

import { Download, ChevronDown, X, Mail, Twitter, User } from "lucide-react";

export interface Contact {

  id: string;

  name: string;

  email: string;

  connectionStrength: "Very weak" | "Weak" | "Good" | "Very strong";

  twitterFollowers: number;

  description?: string;

}

interface ContactsTableProps {

  title?: string;

  contacts?: Contact\[\];

  onContactSelect?: (contactId: string) \=\> void;

  className?: string;

  enableAnimations?: boolean;

}

const defaultContacts: Contact\[\] \= \[

  {

    id: "1",

    name: "Pierre from Claap",

    email: "pierre@claap.io",

    connectionStrength: "Weak",

    twitterFollowers: 2400,

    description: "Tech entrepreneur and investor"

  },

  {

    id: "2",

    name: "HardwareSavvy",

    email: "hardwaresavvy+andr...",

    connectionStrength: "Very strong",

    twitterFollowers: 8900,

    description: "Hardware specialist"

  },

  {

    id: "3",

    name: "Voiceform",

    email: "harrison@voiceform.c...",

    connectionStrength: "Good",

    twitterFollowers: 5200,

    description: "Voice technology expert"

  },

  {

    id: "4",

    name: "Marketer Milk",

    email: "hi@marketmilk.com",

    connectionStrength: "Good",

    twitterFollowers: 6100,

    description: "Marketing strategist"

  },

  {

    id: "5",

    name: "Allen from CAST AI",

    email: "allen@mail.cast.ai",

    connectionStrength: "Weak",

    twitterFollowers: 3300,

    description: "AI infrastructure lead"

  },

  {

    id: "6",

    name: "Marija Krasnovskytė",

    email: "marija@cast.ai",

    connectionStrength: "Very weak",

    twitterFollowers: 1800,

    description: "Technical advisor"

  },

  {

    id: "7",

    name: "eryn@basistheory.com",

    email: "eryn@basistheory.com",

    connectionStrength: "Very weak",

    twitterFollowers: 2100,

    description: "Security specialist"

  },

  {

    id: "8",

    name: "Brad Patterson",

    email: "brad@basistheory.com",

    connectionStrength: "Good",

    twitterFollowers: 4500,

    description: "Product manager"

  },

  {

    id: "9",

    name: "Sarah Chen",

    email: "sarah.chen@techvault.com",

    connectionStrength: "Very strong",

    twitterFollowers: 12400,

    description: "CEO and founder"

  },

  {

    id: "10",

    name: "David Rodriguez",

    email: "david.rodriguez@innovate.io",

    connectionStrength: "Good",

    twitterFollowers: 7800,

    description: "Lead developer"

  },

  {

    id: "11",

    name: "Emily Watson",

    email: "emily.watson@future.co",

    connectionStrength: "Weak",

    twitterFollowers: 3900,

    description: "Marketing director"

  },

  {

    id: "12",

    name: "James Mitchell",

    email: "james@buildit.dev",

    connectionStrength: "Very strong",

    twitterFollowers: 9200,

    description: "Architect and advisor"

  },

  {

    id: "13",

    name: "Lisa Anderson",

    email: "lisa.anderson@ventures.com",

    connectionStrength: "Good",

    twitterFollowers: 5600,

    description: "Venture investor"

  },

  {

    id: "14",

    name: "Michael Zhang",

    email: "michael@cloudtech.ai",

    connectionStrength: "Weak",

    twitterFollowers: 4100,

    description: "Infrastructure engineer"

  },

  {

    id: "15",

    name: "Jennifer Lee",

    email: "jen@designsystem.io",

    connectionStrength: "Very strong",

    twitterFollowers: 11200,

    description: "Design system lead"

  },

  {

    id: "16",

    name: "Robert Chang",

    email: "robert.chang@quantify.co",

    connectionStrength: "Good",

    twitterFollowers: 6800,

    description: "Analytics expert"

  },

  {

    id: "17",

    name: "Amanda Pierce",

    email: "amanda@growthlab.com",

    connectionStrength: "Weak",

    twitterFollowers: 2900,

    description: "Growth consultant"

  },

  {

    id: "18",

    name: "Christopher Hayes",

    email: "chris.hayes@webscale.io",

    connectionStrength: "Very strong",

    twitterFollowers: 13500,

    description: "Platform engineer"

  },

  {

    id: "19",

    name: "Victoria Moore",

    email: "victoria@datasync.com",

    connectionStrength: "Good",

    twitterFollowers: 7100,

    description: "Data scientist"

  },

  {

    id: "20",

    name: "Nicholas Brown",

    email: "nick@apibase.dev",

    connectionStrength: "Very weak",

    twitterFollowers: 1500,

    description: "API developer"

  },

  {

    id: "21",

    name: "Rebecca Sullivan",

    email: "rebecca.s@innovationlab.io",

    connectionStrength: "Good",

    twitterFollowers: 8300,

    description: "Innovation strategist"

  },

  {

    id: "22",

    name: "Thomas Wright",

    email: "thomas@blockchain.tech",

    connectionStrength: "Weak",

    twitterFollowers: 3700,

    description: "Blockchain developer"

  },

  {

    id: "23",

    name: "Maria Garcia",

    email: "maria.garcia@futuretech.com",

    connectionStrength: "Very strong",

    twitterFollowers: 10800,

    description: "Tech evangelist"

  },

  {

    id: "24",

    name: "Daniel Park",

    email: "daniel@smartsolutions.ai",

    connectionStrength: "Good",

    twitterFollowers: 6400,

    description: "Solutions architect"

  },

  {

    id: "25",

    name: "Sophie Laurent",

    email: "sophie.laurent@design.co",

    connectionStrength: "Weak",

    twitterFollowers: 4200,

    description: "UX lead"

  }

\];

type SortField \= "name" | "connectionStrength" | "twitterFollowers";

type SortOrder \= "asc" | "desc";

export function ContactsTable({

  title \= "Person",

  contacts: initialContacts \= defaultContacts,

  onContactSelect,

  className \= "",

  enableAnimations \= true

}: ContactsTableProps \= {}) {

  const \[selectedContacts, setSelectedContacts\] \= useState\<string\[\]\>(\[\]);

  const \[mounted, setMounted\] \= useState(false);

  const \[currentPage, setCurrentPage\] \= useState(1);

  const \[sortField, setSortField\] \= useState\<SortField | null\>(null);

  const \[sortOrder, setSortOrder\] \= useState\<SortOrder\>("asc");

  const \[showSortMenu, setShowSortMenu\] \= useState(false);

  const \[showFilterMenu, setShowFilterMenu\] \= useState(false);

  const \[showExportMenu, setShowExportMenu\] \= useState(false);

  const \[filterStrength, setFilterStrength\] \= useState\<string | null\>(null);

  const \[selectedContactDetail, setSelectedContactDetail\] \= useState\<Contact | null\>(null);

  const shouldReduceMotion \= useReducedMotion();

  const { theme } \= useTheme();

  const isDark \= theme \=== "dark";

  const ITEMS\_PER\_PAGE \= 10;

  useEffect(() \=\> {

    setMounted(true);

  }, \[\]);

  const handleContactSelect \= (contactId: string) \=\> {

    setSelectedContacts(prev \=\> {

      if (prev.includes(contactId)) {

        return prev.filter(id \=\> id \!== contactId);

      } else {

        return \[...prev, contactId\];

      }

    });

    if (onContactSelect) {

      onContactSelect(contactId);

    }

  };

  const handleSelectAll \= () \=\> {

    if (selectedContacts.length \=== paginatedContacts.length) {

      setSelectedContacts(\[\]);

    } else {

      setSelectedContacts(paginatedContacts.map(c \=\> c.id));

    }

  };

  const handleSort \= (field: SortField) \=\> {

    if (sortField \=== field) {

      setSortOrder(sortOrder \=== "asc" ? "desc" : "asc");

    } else {

      setSortField(field);

      setSortOrder("asc");

    }

    setShowSortMenu(false);

    setCurrentPage(1);

  };

  const handleFilter \= (strength: string | null) \=\> {

    setFilterStrength(strength);

    setShowFilterMenu(false);

    setCurrentPage(1);

  };

  const sortedAndFilteredContacts \= useMemo(() \=\> {

    let filtered \= \[...initialContacts\];

    if (filterStrength) {

      filtered \= filtered.filter(c \=\> c.connectionStrength \=== filterStrength);

    }

    if (\!sortField) {

      return filtered;

    }

    const sorted \= filtered.sort((a, b) \=\> {

      let aVal: string | number \= a\[sortField\];

      let bVal: string | number \= b\[sortField\];

      if (sortField \=== "connectionStrength") {

        const strengthMap \= {

          "Very weak": 0,

          "Weak": 1,

          "Good": 2,

          "Very strong": 3

        };

        aVal \= strengthMap\[aVal as keyof typeof strengthMap\];

        bVal \= strengthMap\[bVal as keyof typeof strengthMap\];

      }

      if (aVal \< bVal) return sortOrder \=== "asc" ? \-1 : 1;

      if (aVal \> bVal) return sortOrder \=== "asc" ? 1 : \-1;

      return 0;

    });

    return sorted;

  }, \[initialContacts, sortField, sortOrder, filterStrength\]);

  const paginatedContacts \= useMemo(() \=\> {

    const startIdx \= (currentPage \- 1\) \* ITEMS\_PER\_PAGE;

    return sortedAndFilteredContacts.slice(startIdx, startIdx \+ ITEMS\_PER\_PAGE);

  }, \[sortedAndFilteredContacts, currentPage\]);

  const totalPages \= Math.ceil(sortedAndFilteredContacts.length / ITEMS\_PER\_PAGE);

  const getStrengthColor \= (strength: string) \=\> {

    if (\!mounted) {

      const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

        "Very weak": {

          bgColor: "bg-red-500/10",

          borderColor: "border-red-500/30",

          textColor: "text-red-400",

          dotColor: "bg-red-400"

        },

        "Weak": {

          bgColor: "bg-orange-500/10",

          borderColor: "border-orange-500/30",

          textColor: "text-orange-400",

          dotColor: "bg-orange-400"

        },

        "Good": {

          bgColor: "bg-blue-500/10",

          borderColor: "border-blue-500/30",

          textColor: "text-blue-400",

          dotColor: "bg-blue-400"

        },

        "Very strong": {

          bgColor: "bg-green-500/10",

          borderColor: "border-green-500/30",

          textColor: "text-green-400",

          dotColor: "bg-green-400"

        }

      };

      return strengthMap\[strength\];

    }

    const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

      "Very weak": {

        bgColor: isDark ? "bg-red-500/10" : "bg-red-50",

        borderColor: isDark ? "border-red-500/30" : "border-red-200",

        textColor: isDark ? "text-red-400" : "text-red-600",

        dotColor: isDark ? "bg-red-400" : "bg-red-600"

      },

      "Weak": {

        bgColor: isDark ? "bg-orange-500/10" : "bg-orange-50",

        borderColor: isDark ? "border-orange-500/30" : "border-orange-200",

        textColor: isDark ? "text-orange-400" : "text-orange-600",

        dotColor: isDark ? "bg-orange-400" : "bg-orange-600"

      },

      "Good": {

        bgColor: isDark ? "bg-blue-500/10" : "bg-blue-50",

        borderColor: isDark ? "border-blue-500/30" : "border-blue-200",

        textColor: isDark ? "text-blue-400" : "text-blue-600",

        dotColor: isDark ? "bg-blue-400" : "bg-blue-600"

      },

      "Very strong": {

        bgColor: isDark ? "bg-green-500/10" : "bg-green-50",

        borderColor: isDark ? "border-green-500/30" : "border-green-200",

        textColor: isDark ? "text-green-400" : "text-green-600",

        dotColor: isDark ? "bg-green-400" : "bg-green-600"

      }

    };

    return strengthMap\[strength\];

  };

  const exportToCSV \= () \=\> {

    const headers \= \["Name", "Email", "Connection Strength", "Twitter Followers", "Description"\];

    const rows \= sortedAndFilteredContacts.map(contact \=\> \[

      contact.name,

      contact.email,

      contact.connectionStrength,

      contact.twitterFollowers,

      contact.description || ""

    \]);

    const csvContent \= \[

      headers.join(","),

      ...rows.map(row \=\> row.map(cell \=\> \`"${String(cell).replace(/"/g, '""')}"\`).join(","))

    \].join("\\n");

    const blob \= new Blob(\[csvContent\], { type: "text/csv;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.csv\`;

    link.click();

  };

  const exportToJSON \= () \=\> {

    const jsonContent \= JSON.stringify(sortedAndFilteredContacts, null, 2);

    const blob \= new Blob(\[jsonContent\], { type: "application/json;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.json\`;

    link.click();

  };

  const shouldAnimate \= enableAnimations && \!shouldReduceMotion;

  const containerVariants \= {

    visible: {

      transition: {

        staggerChildren: 0.04,

        delayChildren: 0.1,

      },

    }

  };

  const rowVariants \= {

    hidden: { 

      opacity: 0, 

      y: 20,

      scale: 0.98,

      filter: "blur(4px)" 

    },

    visible: {

      opacity: 1,

      y: 0,

      scale: 1,

      filter: "blur(0px)",

      transition: {

        type: "spring",

        stiffness: 400,

        damping: 25,

        mass: 0.7,

      },

    },

    exit: {

      opacity: 0,

      y: \-10,

      transition: { duration: 0.2 }

    }

  };

  return (

    \<div className={\`w-full max-w-7xl mx-auto ${className}\`}\>

      \<div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"\>

        \<div className="flex items-center gap-2"\>

        \</div\>

        

        \<div className="flex items-center gap-2 flex-wrap"\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowFilterMenu(\!showFilterMenu)}

              className={\`px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md ${filterStrength ? 'ring-2 ring-primary/30' : ''}\`}

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M2 3H14M4 8H12M6 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

              \</svg\>

              Filter

              {filterStrength && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

            \</button\>

            

            {showFilterMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowFilterMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-44 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleFilter(null)}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${\!filterStrength ? 'bg-muted/30' : ''}\`}

                  \>

                    All Connections

                  \</button\>

                  \<div className="h-px bg-border/30 my-1" /\>

                  {\["Very strong", "Good", "Weak", "Very weak"\].map((strength) \=\> (

                    \<button

                      key={strength}

                      onClick={() \=\> handleFilter(strength)}

                      className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 ${filterStrength \=== strength ? 'bg-muted/30' : ''}\`}

                    \>

                      {strength}

                    \</button\>

                  ))}

                \</div\>

              \</\>

            )}

          \</div\>

          

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowSortMenu(\!showSortMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M3 6L6 3L9 6M6 3V13M13 10L10 13L7 10M10 13V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/\>

              \</svg\>

              Sort {sortField && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showSortMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowSortMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-48 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleSort("name")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "name" ? 'bg-muted/30' : ''}\`}

                  \>

                    Name {sortField \=== "name" && \`(${sortOrder \=== "asc" ? "A-Z" : "Z-A"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("connectionStrength")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "connectionStrength" ? 'bg-muted/30' : ''}\`}

                  \>

                    Connection {sortField \=== "connectionStrength" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("twitterFollowers")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "twitterFollowers" ? 'bg-muted/30' : ''}\`}

                  \>

                    Followers {sortField \=== "twitterFollowers" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowExportMenu(\!showExportMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<Download size={14} /\>

              Export

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showExportMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowExportMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-32 bg-background border border-border/50 shadow-lg rounded-md z-20"\>

                  \<button

                    onClick={() \=\> {

                      exportToCSV();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2"

                  \>

                    CSV

                  \</button\>

                  \<button

                    onClick={() \=\> {

                      exportToJSON();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 border-t border-border/30"

                  \>

                    JSON

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

        \</div\>

      \</div\>

      \<div className="bg-background border border-border/50 overflow-hidden rounded-lg relative"\>

        \<div className="overflow-x-auto"\>

          \<div className="min-w-\[1100px\]"\>

            \<div 

              className="px-3 py-3 text-xs font-medium text-muted-foreground/60 bg-muted/5 border-b border-border/30 text-left"

              style={{

                display: 'grid',

                gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                columnGap: '0px'

              }}

            \>

              \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                \<input 

                  type="checkbox" 

                  className="w-4 h-4 rounded border-border/40 cursor-pointer"

                  style={mounted ? {

                    accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                  } : {}}

                  checked={paginatedContacts.length \> 0 && selectedContacts.length \=== paginatedContacts.length}

                  onChange={handleSelectAll}

                /\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>{title}\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 8L6 5L10 9L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Connection Streng...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M2 2H4M2 8H6M2 14H8M10 2V14M14 4V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Twitter Follo...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M2 6L8 9L14 6" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>Email Addresses\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 3H13M3 8H13M3 13H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Description\</span\>

              \</div\>

              \<div className="flex items-center justify-center px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-30"\>

                  \<circle cx="8" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="13" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="3" cy="8" r="1" fill="currentColor"/\>

                \</svg\>

              \</div\>

            \</div\>

            \<AnimatePresence mode="wait"\>

              \<motion.div

                key={\`page-${currentPage}\`}

                variants={shouldAnimate ? containerVariants : {}}

                initial={shouldAnimate ? "hidden" : "visible"}

                animate="visible"

              \>

                {paginatedContacts.map((contact) \=\> (

                  \<motion.div key={contact.id} variants={shouldAnimate ? rowVariants : {}}\>

                    \<div

                      className={\`px-3 py-3.5 group relative transition-all duration-150 border-b border-border/20 ${

                        selectedContacts.includes(contact.id)

                          ? "bg-muted/30" 

                          : "bg-muted/5 hover:bg-muted/20"

                      }\`}

                      style={{

                        display: 'grid',

                        gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                        columnGap: '0px',

                        alignItems: 'center'

                      }}

                    \>

                      \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                        \<input 

                          type="checkbox" 

                          className="w-4 h-4 rounded border-border/40 cursor-pointer"

                          style={mounted ? {

                            accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                          } : {}}

                          checked={selectedContacts.includes(contact.id)}

                          onChange={() \=\> handleContactSelect(contact.id)}

                        /\>

                      \</div\>

                      \<div className="flex items-center gap-2 min-w-0 border-r border-border/20 px-3"\>

                        \<div className="inline-flex items-center gap-2 px-2 py-1 bg-muted/30 rounded-full"\>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-50 flex-shrink-0"\>

                            \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                            \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                          \</svg\>

                          \<div className="min-w-0"\>

                            \<div className="text-sm text-foreground truncate"\>{contact.name}\</div\>

                          \</div\>

                        \</div\>

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        {(() \=\> {

                          const { bgColor, textColor, dotColor } \= getStrengthColor(contact.connectionStrength);

                          return (

                            \<div className={\`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium ${bgColor} ${textColor} rounded-md\`}\>

                              {contact.connectionStrength \=== "Very strong" ? (

                                \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                  \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                                \</svg\>

                              ) : (

                                \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                              )}

                              {contact.connectionStrength}

                            \</div\>

                          );

                        })()}

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        \<span className="text-sm text-foreground/80"\>

                          {contact.twitterFollowers.toLocaleString()}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<a 

                          href={\`mailto:${contact.email}\`}

                          className="text-sm text-blue-500 hover:text-blue-600 truncate"

                          onClick={(e) \=\> e.stopPropagation()}

                        \>

                          {contact.email}

                        \</a\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<span className="text-sm text-muted-foreground/80 truncate"\>

                          {contact.description || "—"}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center justify-center px-3"\>

                        \<button

                          onClick={() \=\> setSelectedContactDetail(contact)}

                          className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity cursor-pointer"

                        \>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                            \<circle cx="8" cy="3" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="8" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="13" r="1.5" fill="currentColor"/\>

                          \</svg\>

                        \</button\>

                      \</div\>

                    \</div\>

                  \</motion.div\>

                ))}

              \</motion.div\>

            \</AnimatePresence\>

          \</div\>

        \</div\>

        \<AnimatePresence\>

          {selectedContactDetail && (

            \<motion.div

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              transition={{ duration: 0.2 }}

              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center z-10"

              onClick={() \=\> setSelectedContactDetail(null)}

            \>

              \<motion.div

                initial={{ scale: 0.8, opacity: 0, y: 20 }}

                animate={{ scale: 1, opacity: 1, y: 0 }}

                exit={{ scale: 0.8, opacity: 0, y: 20 }}

                transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}

                className="bg-card border border-border rounded-xl p-6 mx-6 shadow-lg relative max-w-md w-full"

                onClick={(e) \=\> e.stopPropagation()}

              \>

                \<button

                  onClick={() \=\> setSelectedContactDetail(null)}

                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-muted/50 hover:bg-muted/70 flex items-center justify-center transition-colors"

                \>

                  \<X className="w-3 h-3 text-muted-foreground" /\>

                \</button\>

                \<div className="space-y-4"\>

                  \<div className="flex items-center gap-3"\>

                    \<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"\>

                      \<User className="w-6 h-6 text-primary" /\>

                    \</div\>

                    \<div\>

                      \<h3 className="text-lg font-semibold text-foreground"\>

                        {selectedContactDetail.name}

                      \</h3\>

                      {(() \=\> {

                        const { bgColor, textColor, dotColor } \= getStrengthColor(selectedContactDetail.connectionStrength);

                        return (

                          \<div className={\`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${bgColor} ${textColor} rounded-md mt-1\`}\>

                            {selectedContactDetail.connectionStrength \=== "Very strong" ? (

                              \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                              \</svg\>

                            ) : (

                              \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                            )}

                            {selectedContactDetail.connectionStrength}

                          \</div\>

                        );

                      })()}

                    \</div\>

                  \</div\>

                  \<div className="space-y-3"\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Mail className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Email\</span\>

                      \</div\>

                      \<a 

                        href={\`mailto:${selectedContactDetail.email}\`}

                        className="text-sm text-blue-500 hover:text-blue-600"

                      \>

                        {selectedContactDetail.email}

                      \</a\>

                    \</div\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Twitter className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Twitter Followers\</span\>

                      \</div\>

                      \<p className="text-sm font-medium text-foreground"\>

                        {selectedContactDetail.twitterFollowers.toLocaleString()}

                      \</p\>

                    \</div\>

                    {selectedContactDetail.description && (

                      \<div\>

                        \<div className="flex items-center gap-1.5 mb-1"\>

                          \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Description\</span\>

                        \</div\>

                        \<p className="text-sm text-muted-foreground"\>

                          {selectedContactDetail.description}

                        \</p\>

                      \</div\>

                    )}

                  \</div\>

                  \<div className="pt-3 border-t border-border/50"\>

                    \<motion.button

                      whileHover={{ scale: 1.02 }}

                      whileTap={{ scale: 0.98 }}

                      className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-medium transition-colors"

                      onClick={() \=\> {

                        window.location.href \= \`mailto:${selectedContactDetail.email}\`;

                      }}

                    \>

                      Send Email

                    \</motion.button\>

                  \</div\>

                \</div\>

              \</motion.div\>

            \</motion.div\>

          )}

        \</AnimatePresence\>

      \</div\>

      {totalPages \> 1 && (

        \<div className="mt-4 flex items-center justify-between px-2"\>

          \<div className="text-xs text-muted-foreground/70"\>

            Page {currentPage} of {totalPages} • {sortedAndFilteredContacts.length} contacts

          \</div\>

          

          \<div className="flex gap-1.5"\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.max(1, prev \- 1))}

              disabled={currentPage \=== 1}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Previous

            \</button\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.min(totalPages, prev \+ 1))}

              disabled={currentPage \=== totalPages}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Next

            \</button\>

          \</div\>

        \</div\>

      )}

    \</div\>

  );

}

# CRM \- Activity

Aku berikan kodingan, tiru bungkus tablenya, kolom checklist pada table, interaksi, button filter, sort, export, pagination

"use client";

import { useState, useEffect, useMemo } from "react";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

import { useTheme } from "next-themes";

import { Download, ChevronDown, X, Mail, Twitter, User } from "lucide-react";

export interface Contact {

  id: string;

  name: string;

  email: string;

  connectionStrength: "Very weak" | "Weak" | "Good" | "Very strong";

  twitterFollowers: number;

  description?: string;

}

interface ContactsTableProps {

  title?: string;

  contacts?: Contact\[\];

  onContactSelect?: (contactId: string) \=\> void;

  className?: string;

  enableAnimations?: boolean;

}

const defaultContacts: Contact\[\] \= \[

  {

    id: "1",

    name: "Pierre from Claap",

    email: "pierre@claap.io",

    connectionStrength: "Weak",

    twitterFollowers: 2400,

    description: "Tech entrepreneur and investor"

  },

  {

    id: "2",

    name: "HardwareSavvy",

    email: "hardwaresavvy+andr...",

    connectionStrength: "Very strong",

    twitterFollowers: 8900,

    description: "Hardware specialist"

  },

  {

    id: "3",

    name: "Voiceform",

    email: "harrison@voiceform.c...",

    connectionStrength: "Good",

    twitterFollowers: 5200,

    description: "Voice technology expert"

  },

  {

    id: "4",

    name: "Marketer Milk",

    email: "hi@marketmilk.com",

    connectionStrength: "Good",

    twitterFollowers: 6100,

    description: "Marketing strategist"

  },

  {

    id: "5",

    name: "Allen from CAST AI",

    email: "allen@mail.cast.ai",

    connectionStrength: "Weak",

    twitterFollowers: 3300,

    description: "AI infrastructure lead"

  },

  {

    id: "6",

    name: "Marija Krasnovskytė",

    email: "marija@cast.ai",

    connectionStrength: "Very weak",

    twitterFollowers: 1800,

    description: "Technical advisor"

  },

  {

    id: "7",

    name: "eryn@basistheory.com",

    email: "eryn@basistheory.com",

    connectionStrength: "Very weak",

    twitterFollowers: 2100,

    description: "Security specialist"

  },

  {

    id: "8",

    name: "Brad Patterson",

    email: "brad@basistheory.com",

    connectionStrength: "Good",

    twitterFollowers: 4500,

    description: "Product manager"

  },

  {

    id: "9",

    name: "Sarah Chen",

    email: "sarah.chen@techvault.com",

    connectionStrength: "Very strong",

    twitterFollowers: 12400,

    description: "CEO and founder"

  },

  {

    id: "10",

    name: "David Rodriguez",

    email: "david.rodriguez@innovate.io",

    connectionStrength: "Good",

    twitterFollowers: 7800,

    description: "Lead developer"

  },

  {

    id: "11",

    name: "Emily Watson",

    email: "emily.watson@future.co",

    connectionStrength: "Weak",

    twitterFollowers: 3900,

    description: "Marketing director"

  },

  {

    id: "12",

    name: "James Mitchell",

    email: "james@buildit.dev",

    connectionStrength: "Very strong",

    twitterFollowers: 9200,

    description: "Architect and advisor"

  },

  {

    id: "13",

    name: "Lisa Anderson",

    email: "lisa.anderson@ventures.com",

    connectionStrength: "Good",

    twitterFollowers: 5600,

    description: "Venture investor"

  },

  {

    id: "14",

    name: "Michael Zhang",

    email: "michael@cloudtech.ai",

    connectionStrength: "Weak",

    twitterFollowers: 4100,

    description: "Infrastructure engineer"

  },

  {

    id: "15",

    name: "Jennifer Lee",

    email: "jen@designsystem.io",

    connectionStrength: "Very strong",

    twitterFollowers: 11200,

    description: "Design system lead"

  },

  {

    id: "16",

    name: "Robert Chang",

    email: "robert.chang@quantify.co",

    connectionStrength: "Good",

    twitterFollowers: 6800,

    description: "Analytics expert"

  },

  {

    id: "17",

    name: "Amanda Pierce",

    email: "amanda@growthlab.com",

    connectionStrength: "Weak",

    twitterFollowers: 2900,

    description: "Growth consultant"

  },

  {

    id: "18",

    name: "Christopher Hayes",

    email: "chris.hayes@webscale.io",

    connectionStrength: "Very strong",

    twitterFollowers: 13500,

    description: "Platform engineer"

  },

  {

    id: "19",

    name: "Victoria Moore",

    email: "victoria@datasync.com",

    connectionStrength: "Good",

    twitterFollowers: 7100,

    description: "Data scientist"

  },

  {

    id: "20",

    name: "Nicholas Brown",

    email: "nick@apibase.dev",

    connectionStrength: "Very weak",

    twitterFollowers: 1500,

    description: "API developer"

  },

  {

    id: "21",

    name: "Rebecca Sullivan",

    email: "rebecca.s@innovationlab.io",

    connectionStrength: "Good",

    twitterFollowers: 8300,

    description: "Innovation strategist"

  },

  {

    id: "22",

    name: "Thomas Wright",

    email: "thomas@blockchain.tech",

    connectionStrength: "Weak",

    twitterFollowers: 3700,

    description: "Blockchain developer"

  },

  {

    id: "23",

    name: "Maria Garcia",

    email: "maria.garcia@futuretech.com",

    connectionStrength: "Very strong",

    twitterFollowers: 10800,

    description: "Tech evangelist"

  },

  {

    id: "24",

    name: "Daniel Park",

    email: "daniel@smartsolutions.ai",

    connectionStrength: "Good",

    twitterFollowers: 6400,

    description: "Solutions architect"

  },

  {

    id: "25",

    name: "Sophie Laurent",

    email: "sophie.laurent@design.co",

    connectionStrength: "Weak",

    twitterFollowers: 4200,

    description: "UX lead"

  }

\];

type SortField \= "name" | "connectionStrength" | "twitterFollowers";

type SortOrder \= "asc" | "desc";

export function ContactsTable({

  title \= "Person",

  contacts: initialContacts \= defaultContacts,

  onContactSelect,

  className \= "",

  enableAnimations \= true

}: ContactsTableProps \= {}) {

  const \[selectedContacts, setSelectedContacts\] \= useState\<string\[\]\>(\[\]);

  const \[mounted, setMounted\] \= useState(false);

  const \[currentPage, setCurrentPage\] \= useState(1);

  const \[sortField, setSortField\] \= useState\<SortField | null\>(null);

  const \[sortOrder, setSortOrder\] \= useState\<SortOrder\>("asc");

  const \[showSortMenu, setShowSortMenu\] \= useState(false);

  const \[showFilterMenu, setShowFilterMenu\] \= useState(false);

  const \[showExportMenu, setShowExportMenu\] \= useState(false);

  const \[filterStrength, setFilterStrength\] \= useState\<string | null\>(null);

  const \[selectedContactDetail, setSelectedContactDetail\] \= useState\<Contact | null\>(null);

  const shouldReduceMotion \= useReducedMotion();

  const { theme } \= useTheme();

  const isDark \= theme \=== "dark";

  const ITEMS\_PER\_PAGE \= 10;

  useEffect(() \=\> {

    setMounted(true);

  }, \[\]);

  const handleContactSelect \= (contactId: string) \=\> {

    setSelectedContacts(prev \=\> {

      if (prev.includes(contactId)) {

        return prev.filter(id \=\> id \!== contactId);

      } else {

        return \[...prev, contactId\];

      }

    });

    if (onContactSelect) {

      onContactSelect(contactId);

    }

  };

  const handleSelectAll \= () \=\> {

    if (selectedContacts.length \=== paginatedContacts.length) {

      setSelectedContacts(\[\]);

    } else {

      setSelectedContacts(paginatedContacts.map(c \=\> c.id));

    }

  };

  const handleSort \= (field: SortField) \=\> {

    if (sortField \=== field) {

      setSortOrder(sortOrder \=== "asc" ? "desc" : "asc");

    } else {

      setSortField(field);

      setSortOrder("asc");

    }

    setShowSortMenu(false);

    setCurrentPage(1);

  };

  const handleFilter \= (strength: string | null) \=\> {

    setFilterStrength(strength);

    setShowFilterMenu(false);

    setCurrentPage(1);

  };

  const sortedAndFilteredContacts \= useMemo(() \=\> {

    let filtered \= \[...initialContacts\];

    if (filterStrength) {

      filtered \= filtered.filter(c \=\> c.connectionStrength \=== filterStrength);

    }

    if (\!sortField) {

      return filtered;

    }

    const sorted \= filtered.sort((a, b) \=\> {

      let aVal: string | number \= a\[sortField\];

      let bVal: string | number \= b\[sortField\];

      if (sortField \=== "connectionStrength") {

        const strengthMap \= {

          "Very weak": 0,

          "Weak": 1,

          "Good": 2,

          "Very strong": 3

        };

        aVal \= strengthMap\[aVal as keyof typeof strengthMap\];

        bVal \= strengthMap\[bVal as keyof typeof strengthMap\];

      }

      if (aVal \< bVal) return sortOrder \=== "asc" ? \-1 : 1;

      if (aVal \> bVal) return sortOrder \=== "asc" ? 1 : \-1;

      return 0;

    });

    return sorted;

  }, \[initialContacts, sortField, sortOrder, filterStrength\]);

  const paginatedContacts \= useMemo(() \=\> {

    const startIdx \= (currentPage \- 1\) \* ITEMS\_PER\_PAGE;

    return sortedAndFilteredContacts.slice(startIdx, startIdx \+ ITEMS\_PER\_PAGE);

  }, \[sortedAndFilteredContacts, currentPage\]);

  const totalPages \= Math.ceil(sortedAndFilteredContacts.length / ITEMS\_PER\_PAGE);

  const getStrengthColor \= (strength: string) \=\> {

    if (\!mounted) {

      const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

        "Very weak": {

          bgColor: "bg-red-500/10",

          borderColor: "border-red-500/30",

          textColor: "text-red-400",

          dotColor: "bg-red-400"

        },

        "Weak": {

          bgColor: "bg-orange-500/10",

          borderColor: "border-orange-500/30",

          textColor: "text-orange-400",

          dotColor: "bg-orange-400"

        },

        "Good": {

          bgColor: "bg-blue-500/10",

          borderColor: "border-blue-500/30",

          textColor: "text-blue-400",

          dotColor: "bg-blue-400"

        },

        "Very strong": {

          bgColor: "bg-green-500/10",

          borderColor: "border-green-500/30",

          textColor: "text-green-400",

          dotColor: "bg-green-400"

        }

      };

      return strengthMap\[strength\];

    }

    const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

      "Very weak": {

        bgColor: isDark ? "bg-red-500/10" : "bg-red-50",

        borderColor: isDark ? "border-red-500/30" : "border-red-200",

        textColor: isDark ? "text-red-400" : "text-red-600",

        dotColor: isDark ? "bg-red-400" : "bg-red-600"

      },

      "Weak": {

        bgColor: isDark ? "bg-orange-500/10" : "bg-orange-50",

        borderColor: isDark ? "border-orange-500/30" : "border-orange-200",

        textColor: isDark ? "text-orange-400" : "text-orange-600",

        dotColor: isDark ? "bg-orange-400" : "bg-orange-600"

      },

      "Good": {

        bgColor: isDark ? "bg-blue-500/10" : "bg-blue-50",

        borderColor: isDark ? "border-blue-500/30" : "border-blue-200",

        textColor: isDark ? "text-blue-400" : "text-blue-600",

        dotColor: isDark ? "bg-blue-400" : "bg-blue-600"

      },

      "Very strong": {

        bgColor: isDark ? "bg-green-500/10" : "bg-green-50",

        borderColor: isDark ? "border-green-500/30" : "border-green-200",

        textColor: isDark ? "text-green-400" : "text-green-600",

        dotColor: isDark ? "bg-green-400" : "bg-green-600"

      }

    };

    return strengthMap\[strength\];

  };

  const exportToCSV \= () \=\> {

    const headers \= \["Name", "Email", "Connection Strength", "Twitter Followers", "Description"\];

    const rows \= sortedAndFilteredContacts.map(contact \=\> \[

      contact.name,

      contact.email,

      contact.connectionStrength,

      contact.twitterFollowers,

      contact.description || ""

    \]);

    const csvContent \= \[

      headers.join(","),

      ...rows.map(row \=\> row.map(cell \=\> \`"${String(cell).replace(/"/g, '""')}"\`).join(","))

    \].join("\\n");

    const blob \= new Blob(\[csvContent\], { type: "text/csv;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.csv\`;

    link.click();

  };

  const exportToJSON \= () \=\> {

    const jsonContent \= JSON.stringify(sortedAndFilteredContacts, null, 2);

    const blob \= new Blob(\[jsonContent\], { type: "application/json;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.json\`;

    link.click();

  };

  const shouldAnimate \= enableAnimations && \!shouldReduceMotion;

  const containerVariants \= {

    visible: {

      transition: {

        staggerChildren: 0.04,

        delayChildren: 0.1,

      },

    }

  };

  const rowVariants \= {

    hidden: { 

      opacity: 0, 

      y: 20,

      scale: 0.98,

      filter: "blur(4px)" 

    },

    visible: {

      opacity: 1,

      y: 0,

      scale: 1,

      filter: "blur(0px)",

      transition: {

        type: "spring",

        stiffness: 400,

        damping: 25,

        mass: 0.7,

      },

    },

    exit: {

      opacity: 0,

      y: \-10,

      transition: { duration: 0.2 }

    }

  };

  return (

    \<div className={\`w-full max-w-7xl mx-auto ${className}\`}\>

      \<div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"\>

        \<div className="flex items-center gap-2"\>

        \</div\>

        

        \<div className="flex items-center gap-2 flex-wrap"\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowFilterMenu(\!showFilterMenu)}

              className={\`px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md ${filterStrength ? 'ring-2 ring-primary/30' : ''}\`}

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M2 3H14M4 8H12M6 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

              \</svg\>

              Filter

              {filterStrength && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

            \</button\>

            

            {showFilterMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowFilterMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-44 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleFilter(null)}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${\!filterStrength ? 'bg-muted/30' : ''}\`}

                  \>

                    All Connections

                  \</button\>

                  \<div className="h-px bg-border/30 my-1" /\>

                  {\["Very strong", "Good", "Weak", "Very weak"\].map((strength) \=\> (

                    \<button

                      key={strength}

                      onClick={() \=\> handleFilter(strength)}

                      className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 ${filterStrength \=== strength ? 'bg-muted/30' : ''}\`}

                    \>

                      {strength}

                    \</button\>

                  ))}

                \</div\>

              \</\>

            )}

          \</div\>

          

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowSortMenu(\!showSortMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M3 6L6 3L9 6M6 3V13M13 10L10 13L7 10M10 13V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/\>

              \</svg\>

              Sort {sortField && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showSortMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowSortMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-48 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleSort("name")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "name" ? 'bg-muted/30' : ''}\`}

                  \>

                    Name {sortField \=== "name" && \`(${sortOrder \=== "asc" ? "A-Z" : "Z-A"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("connectionStrength")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "connectionStrength" ? 'bg-muted/30' : ''}\`}

                  \>

                    Connection {sortField \=== "connectionStrength" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("twitterFollowers")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "twitterFollowers" ? 'bg-muted/30' : ''}\`}

                  \>

                    Followers {sortField \=== "twitterFollowers" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowExportMenu(\!showExportMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<Download size={14} /\>

              Export

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showExportMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowExportMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-32 bg-background border border-border/50 shadow-lg rounded-md z-20"\>

                  \<button

                    onClick={() \=\> {

                      exportToCSV();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2"

                  \>

                    CSV

                  \</button\>

                  \<button

                    onClick={() \=\> {

                      exportToJSON();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 border-t border-border/30"

                  \>

                    JSON

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

        \</div\>

      \</div\>

      \<div className="bg-background border border-border/50 overflow-hidden rounded-lg relative"\>

        \<div className="overflow-x-auto"\>

          \<div className="min-w-\[1100px\]"\>

            \<div 

              className="px-3 py-3 text-xs font-medium text-muted-foreground/60 bg-muted/5 border-b border-border/30 text-left"

              style={{

                display: 'grid',

                gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                columnGap: '0px'

              }}

            \>

              \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                \<input 

                  type="checkbox" 

                  className="w-4 h-4 rounded border-border/40 cursor-pointer"

                  style={mounted ? {

                    accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                  } : {}}

                  checked={paginatedContacts.length \> 0 && selectedContacts.length \=== paginatedContacts.length}

                  onChange={handleSelectAll}

                /\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>{title}\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 8L6 5L10 9L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Connection Streng...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M2 2H4M2 8H6M2 14H8M10 2V14M14 4V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Twitter Follo...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M2 6L8 9L14 6" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>Email Addresses\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 3H13M3 8H13M3 13H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Description\</span\>

              \</div\>

              \<div className="flex items-center justify-center px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-30"\>

                  \<circle cx="8" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="13" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="3" cy="8" r="1" fill="currentColor"/\>

                \</svg\>

              \</div\>

            \</div\>

            \<AnimatePresence mode="wait"\>

              \<motion.div

                key={\`page-${currentPage}\`}

                variants={shouldAnimate ? containerVariants : {}}

                initial={shouldAnimate ? "hidden" : "visible"}

                animate="visible"

              \>

                {paginatedContacts.map((contact) \=\> (

                  \<motion.div key={contact.id} variants={shouldAnimate ? rowVariants : {}}\>

                    \<div

                      className={\`px-3 py-3.5 group relative transition-all duration-150 border-b border-border/20 ${

                        selectedContacts.includes(contact.id)

                          ? "bg-muted/30" 

                          : "bg-muted/5 hover:bg-muted/20"

                      }\`}

                      style={{

                        display: 'grid',

                        gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                        columnGap: '0px',

                        alignItems: 'center'

                      }}

                    \>

                      \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                        \<input 

                          type="checkbox" 

                          className="w-4 h-4 rounded border-border/40 cursor-pointer"

                          style={mounted ? {

                            accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                          } : {}}

                          checked={selectedContacts.includes(contact.id)}

                          onChange={() \=\> handleContactSelect(contact.id)}

                        /\>

                      \</div\>

                      \<div className="flex items-center gap-2 min-w-0 border-r border-border/20 px-3"\>

                        \<div className="inline-flex items-center gap-2 px-2 py-1 bg-muted/30 rounded-full"\>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-50 flex-shrink-0"\>

                            \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                            \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                          \</svg\>

                          \<div className="min-w-0"\>

                            \<div className="text-sm text-foreground truncate"\>{contact.name}\</div\>

                          \</div\>

                        \</div\>

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        {(() \=\> {

                          const { bgColor, textColor, dotColor } \= getStrengthColor(contact.connectionStrength);

                          return (

                            \<div className={\`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium ${bgColor} ${textColor} rounded-md\`}\>

                              {contact.connectionStrength \=== "Very strong" ? (

                                \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                  \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                                \</svg\>

                              ) : (

                                \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                              )}

                              {contact.connectionStrength}

                            \</div\>

                          );

                        })()}

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        \<span className="text-sm text-foreground/80"\>

                          {contact.twitterFollowers.toLocaleString()}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<a 

                          href={\`mailto:${contact.email}\`}

                          className="text-sm text-blue-500 hover:text-blue-600 truncate"

                          onClick={(e) \=\> e.stopPropagation()}

                        \>

                          {contact.email}

                        \</a\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<span className="text-sm text-muted-foreground/80 truncate"\>

                          {contact.description || "—"}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center justify-center px-3"\>

                        \<button

                          onClick={() \=\> setSelectedContactDetail(contact)}

                          className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity cursor-pointer"

                        \>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                            \<circle cx="8" cy="3" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="8" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="13" r="1.5" fill="currentColor"/\>

                          \</svg\>

                        \</button\>

                      \</div\>

                    \</div\>

                  \</motion.div\>

                ))}

              \</motion.div\>

            \</AnimatePresence\>

          \</div\>

        \</div\>

        \<AnimatePresence\>

          {selectedContactDetail && (

            \<motion.div

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              transition={{ duration: 0.2 }}

              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center z-10"

              onClick={() \=\> setSelectedContactDetail(null)}

            \>

              \<motion.div

                initial={{ scale: 0.8, opacity: 0, y: 20 }}

                animate={{ scale: 1, opacity: 1, y: 0 }}

                exit={{ scale: 0.8, opacity: 0, y: 20 }}

                transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}

                className="bg-card border border-border rounded-xl p-6 mx-6 shadow-lg relative max-w-md w-full"

                onClick={(e) \=\> e.stopPropagation()}

              \>

                \<button

                  onClick={() \=\> setSelectedContactDetail(null)}

                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-muted/50 hover:bg-muted/70 flex items-center justify-center transition-colors"

                \>

                  \<X className="w-3 h-3 text-muted-foreground" /\>

                \</button\>

                \<div className="space-y-4"\>

                  \<div className="flex items-center gap-3"\>

                    \<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"\>

                      \<User className="w-6 h-6 text-primary" /\>

                    \</div\>

                    \<div\>

                      \<h3 className="text-lg font-semibold text-foreground"\>

                        {selectedContactDetail.name}

                      \</h3\>

                      {(() \=\> {

                        const { bgColor, textColor, dotColor } \= getStrengthColor(selectedContactDetail.connectionStrength);

                        return (

                          \<div className={\`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${bgColor} ${textColor} rounded-md mt-1\`}\>

                            {selectedContactDetail.connectionStrength \=== "Very strong" ? (

                              \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                              \</svg\>

                            ) : (

                              \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                            )}

                            {selectedContactDetail.connectionStrength}

                          \</div\>

                        );

                      })()}

                    \</div\>

                  \</div\>

                  \<div className="space-y-3"\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Mail className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Email\</span\>

                      \</div\>

                      \<a 

                        href={\`mailto:${selectedContactDetail.email}\`}

                        className="text-sm text-blue-500 hover:text-blue-600"

                      \>

                        {selectedContactDetail.email}

                      \</a\>

                    \</div\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Twitter className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Twitter Followers\</span\>

                      \</div\>

                      \<p className="text-sm font-medium text-foreground"\>

                        {selectedContactDetail.twitterFollowers.toLocaleString()}

                      \</p\>

                    \</div\>

                    {selectedContactDetail.description && (

                      \<div\>

                        \<div className="flex items-center gap-1.5 mb-1"\>

                          \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Description\</span\>

                        \</div\>

                        \<p className="text-sm text-muted-foreground"\>

                          {selectedContactDetail.description}

                        \</p\>

                      \</div\>

                    )}

                  \</div\>

                  \<div className="pt-3 border-t border-border/50"\>

                    \<motion.button

                      whileHover={{ scale: 1.02 }}

                      whileTap={{ scale: 0.98 }}

                      className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-medium transition-colors"

                      onClick={() \=\> {

                        window.location.href \= \`mailto:${selectedContactDetail.email}\`;

                      }}

                    \>

                      Send Email

                    \</motion.button\>

                  \</div\>

                \</div\>

              \</motion.div\>

            \</motion.div\>

          )}

        \</AnimatePresence\>

      \</div\>

      {totalPages \> 1 && (

        \<div className="mt-4 flex items-center justify-between px-2"\>

          \<div className="text-xs text-muted-foreground/70"\>

            Page {currentPage} of {totalPages} • {sortedAndFilteredContacts.length} contacts

          \</div\>

          

          \<div className="flex gap-1.5"\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.max(1, prev \- 1))}

              disabled={currentPage \=== 1}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Previous

            \</button\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.min(totalPages, prev \+ 1))}

              disabled={currentPage \=== totalPages}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Next

            \</button\>

          \</div\>

        \</div\>

      )}

    \</div\>

  );

}

# CRM \- Client success

list client akan terisi jika kondisi apa?

# Sales \- Pipeline

pada bagian view list table, buat seperti ini

Aku berikan kodingan, tiru bungkus tablenya, kolom checklist pada table, interaksi, button filter, sort, export, pagination

"use client";

import { useState, useEffect, useMemo } from "react";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

import { useTheme } from "next-themes";

import { Download, ChevronDown, X, Mail, Twitter, User } from "lucide-react";

export interface Contact {

  id: string;

  name: string;

  email: string;

  connectionStrength: "Very weak" | "Weak" | "Good" | "Very strong";

  twitterFollowers: number;

  description?: string;

}

interface ContactsTableProps {

  title?: string;

  contacts?: Contact\[\];

  onContactSelect?: (contactId: string) \=\> void;

  className?: string;

  enableAnimations?: boolean;

}

const defaultContacts: Contact\[\] \= \[

  {

    id: "1",

    name: "Pierre from Claap",

    email: "pierre@claap.io",

    connectionStrength: "Weak",

    twitterFollowers: 2400,

    description: "Tech entrepreneur and investor"

  },

  {

    id: "2",

    name: "HardwareSavvy",

    email: "hardwaresavvy+andr...",

    connectionStrength: "Very strong",

    twitterFollowers: 8900,

    description: "Hardware specialist"

  },

  {

    id: "3",

    name: "Voiceform",

    email: "harrison@voiceform.c...",

    connectionStrength: "Good",

    twitterFollowers: 5200,

    description: "Voice technology expert"

  },

  {

    id: "4",

    name: "Marketer Milk",

    email: "hi@marketmilk.com",

    connectionStrength: "Good",

    twitterFollowers: 6100,

    description: "Marketing strategist"

  },

  {

    id: "5",

    name: "Allen from CAST AI",

    email: "allen@mail.cast.ai",

    connectionStrength: "Weak",

    twitterFollowers: 3300,

    description: "AI infrastructure lead"

  },

  {

    id: "6",

    name: "Marija Krasnovskytė",

    email: "marija@cast.ai",

    connectionStrength: "Very weak",

    twitterFollowers: 1800,

    description: "Technical advisor"

  },

  {

    id: "7",

    name: "eryn@basistheory.com",

    email: "eryn@basistheory.com",

    connectionStrength: "Very weak",

    twitterFollowers: 2100,

    description: "Security specialist"

  },

  {

    id: "8",

    name: "Brad Patterson",

    email: "brad@basistheory.com",

    connectionStrength: "Good",

    twitterFollowers: 4500,

    description: "Product manager"

  },

  {

    id: "9",

    name: "Sarah Chen",

    email: "sarah.chen@techvault.com",

    connectionStrength: "Very strong",

    twitterFollowers: 12400,

    description: "CEO and founder"

  },

  {

    id: "10",

    name: "David Rodriguez",

    email: "david.rodriguez@innovate.io",

    connectionStrength: "Good",

    twitterFollowers: 7800,

    description: "Lead developer"

  },

  {

    id: "11",

    name: "Emily Watson",

    email: "emily.watson@future.co",

    connectionStrength: "Weak",

    twitterFollowers: 3900,

    description: "Marketing director"

  },

  {

    id: "12",

    name: "James Mitchell",

    email: "james@buildit.dev",

    connectionStrength: "Very strong",

    twitterFollowers: 9200,

    description: "Architect and advisor"

  },

  {

    id: "13",

    name: "Lisa Anderson",

    email: "lisa.anderson@ventures.com",

    connectionStrength: "Good",

    twitterFollowers: 5600,

    description: "Venture investor"

  },

  {

    id: "14",

    name: "Michael Zhang",

    email: "michael@cloudtech.ai",

    connectionStrength: "Weak",

    twitterFollowers: 4100,

    description: "Infrastructure engineer"

  },

  {

    id: "15",

    name: "Jennifer Lee",

    email: "jen@designsystem.io",

    connectionStrength: "Very strong",

    twitterFollowers: 11200,

    description: "Design system lead"

  },

  {

    id: "16",

    name: "Robert Chang",

    email: "robert.chang@quantify.co",

    connectionStrength: "Good",

    twitterFollowers: 6800,

    description: "Analytics expert"

  },

  {

    id: "17",

    name: "Amanda Pierce",

    email: "amanda@growthlab.com",

    connectionStrength: "Weak",

    twitterFollowers: 2900,

    description: "Growth consultant"

  },

  {

    id: "18",

    name: "Christopher Hayes",

    email: "chris.hayes@webscale.io",

    connectionStrength: "Very strong",

    twitterFollowers: 13500,

    description: "Platform engineer"

  },

  {

    id: "19",

    name: "Victoria Moore",

    email: "victoria@datasync.com",

    connectionStrength: "Good",

    twitterFollowers: 7100,

    description: "Data scientist"

  },

  {

    id: "20",

    name: "Nicholas Brown",

    email: "nick@apibase.dev",

    connectionStrength: "Very weak",

    twitterFollowers: 1500,

    description: "API developer"

  },

  {

    id: "21",

    name: "Rebecca Sullivan",

    email: "rebecca.s@innovationlab.io",

    connectionStrength: "Good",

    twitterFollowers: 8300,

    description: "Innovation strategist"

  },

  {

    id: "22",

    name: "Thomas Wright",

    email: "thomas@blockchain.tech",

    connectionStrength: "Weak",

    twitterFollowers: 3700,

    description: "Blockchain developer"

  },

  {

    id: "23",

    name: "Maria Garcia",

    email: "maria.garcia@futuretech.com",

    connectionStrength: "Very strong",

    twitterFollowers: 10800,

    description: "Tech evangelist"

  },

  {

    id: "24",

    name: "Daniel Park",

    email: "daniel@smartsolutions.ai",

    connectionStrength: "Good",

    twitterFollowers: 6400,

    description: "Solutions architect"

  },

  {

    id: "25",

    name: "Sophie Laurent",

    email: "sophie.laurent@design.co",

    connectionStrength: "Weak",

    twitterFollowers: 4200,

    description: "UX lead"

  }

\];

type SortField \= "name" | "connectionStrength" | "twitterFollowers";

type SortOrder \= "asc" | "desc";

export function ContactsTable({

  title \= "Person",

  contacts: initialContacts \= defaultContacts,

  onContactSelect,

  className \= "",

  enableAnimations \= true

}: ContactsTableProps \= {}) {

  const \[selectedContacts, setSelectedContacts\] \= useState\<string\[\]\>(\[\]);

  const \[mounted, setMounted\] \= useState(false);

  const \[currentPage, setCurrentPage\] \= useState(1);

  const \[sortField, setSortField\] \= useState\<SortField | null\>(null);

  const \[sortOrder, setSortOrder\] \= useState\<SortOrder\>("asc");

  const \[showSortMenu, setShowSortMenu\] \= useState(false);

  const \[showFilterMenu, setShowFilterMenu\] \= useState(false);

  const \[showExportMenu, setShowExportMenu\] \= useState(false);

  const \[filterStrength, setFilterStrength\] \= useState\<string | null\>(null);

  const \[selectedContactDetail, setSelectedContactDetail\] \= useState\<Contact | null\>(null);

  const shouldReduceMotion \= useReducedMotion();

  const { theme } \= useTheme();

  const isDark \= theme \=== "dark";

  const ITEMS\_PER\_PAGE \= 10;

  useEffect(() \=\> {

    setMounted(true);

  }, \[\]);

  const handleContactSelect \= (contactId: string) \=\> {

    setSelectedContacts(prev \=\> {

      if (prev.includes(contactId)) {

        return prev.filter(id \=\> id \!== contactId);

      } else {

        return \[...prev, contactId\];

      }

    });

    if (onContactSelect) {

      onContactSelect(contactId);

    }

  };

  const handleSelectAll \= () \=\> {

    if (selectedContacts.length \=== paginatedContacts.length) {

      setSelectedContacts(\[\]);

    } else {

      setSelectedContacts(paginatedContacts.map(c \=\> c.id));

    }

  };

  const handleSort \= (field: SortField) \=\> {

    if (sortField \=== field) {

      setSortOrder(sortOrder \=== "asc" ? "desc" : "asc");

    } else {

      setSortField(field);

      setSortOrder("asc");

    }

    setShowSortMenu(false);

    setCurrentPage(1);

  };

  const handleFilter \= (strength: string | null) \=\> {

    setFilterStrength(strength);

    setShowFilterMenu(false);

    setCurrentPage(1);

  };

  const sortedAndFilteredContacts \= useMemo(() \=\> {

    let filtered \= \[...initialContacts\];

    if (filterStrength) {

      filtered \= filtered.filter(c \=\> c.connectionStrength \=== filterStrength);

    }

    if (\!sortField) {

      return filtered;

    }

    const sorted \= filtered.sort((a, b) \=\> {

      let aVal: string | number \= a\[sortField\];

      let bVal: string | number \= b\[sortField\];

      if (sortField \=== "connectionStrength") {

        const strengthMap \= {

          "Very weak": 0,

          "Weak": 1,

          "Good": 2,

          "Very strong": 3

        };

        aVal \= strengthMap\[aVal as keyof typeof strengthMap\];

        bVal \= strengthMap\[bVal as keyof typeof strengthMap\];

      }

      if (aVal \< bVal) return sortOrder \=== "asc" ? \-1 : 1;

      if (aVal \> bVal) return sortOrder \=== "asc" ? 1 : \-1;

      return 0;

    });

    return sorted;

  }, \[initialContacts, sortField, sortOrder, filterStrength\]);

  const paginatedContacts \= useMemo(() \=\> {

    const startIdx \= (currentPage \- 1\) \* ITEMS\_PER\_PAGE;

    return sortedAndFilteredContacts.slice(startIdx, startIdx \+ ITEMS\_PER\_PAGE);

  }, \[sortedAndFilteredContacts, currentPage\]);

  const totalPages \= Math.ceil(sortedAndFilteredContacts.length / ITEMS\_PER\_PAGE);

  const getStrengthColor \= (strength: string) \=\> {

    if (\!mounted) {

      const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

        "Very weak": {

          bgColor: "bg-red-500/10",

          borderColor: "border-red-500/30",

          textColor: "text-red-400",

          dotColor: "bg-red-400"

        },

        "Weak": {

          bgColor: "bg-orange-500/10",

          borderColor: "border-orange-500/30",

          textColor: "text-orange-400",

          dotColor: "bg-orange-400"

        },

        "Good": {

          bgColor: "bg-blue-500/10",

          borderColor: "border-blue-500/30",

          textColor: "text-blue-400",

          dotColor: "bg-blue-400"

        },

        "Very strong": {

          bgColor: "bg-green-500/10",

          borderColor: "border-green-500/30",

          textColor: "text-green-400",

          dotColor: "bg-green-400"

        }

      };

      return strengthMap\[strength\];

    }

    const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

      "Very weak": {

        bgColor: isDark ? "bg-red-500/10" : "bg-red-50",

        borderColor: isDark ? "border-red-500/30" : "border-red-200",

        textColor: isDark ? "text-red-400" : "text-red-600",

        dotColor: isDark ? "bg-red-400" : "bg-red-600"

      },

      "Weak": {

        bgColor: isDark ? "bg-orange-500/10" : "bg-orange-50",

        borderColor: isDark ? "border-orange-500/30" : "border-orange-200",

        textColor: isDark ? "text-orange-400" : "text-orange-600",

        dotColor: isDark ? "bg-orange-400" : "bg-orange-600"

      },

      "Good": {

        bgColor: isDark ? "bg-blue-500/10" : "bg-blue-50",

        borderColor: isDark ? "border-blue-500/30" : "border-blue-200",

        textColor: isDark ? "text-blue-400" : "text-blue-600",

        dotColor: isDark ? "bg-blue-400" : "bg-blue-600"

      },

      "Very strong": {

        bgColor: isDark ? "bg-green-500/10" : "bg-green-50",

        borderColor: isDark ? "border-green-500/30" : "border-green-200",

        textColor: isDark ? "text-green-400" : "text-green-600",

        dotColor: isDark ? "bg-green-400" : "bg-green-600"

      }

    };

    return strengthMap\[strength\];

  };

  const exportToCSV \= () \=\> {

    const headers \= \["Name", "Email", "Connection Strength", "Twitter Followers", "Description"\];

    const rows \= sortedAndFilteredContacts.map(contact \=\> \[

      contact.name,

      contact.email,

      contact.connectionStrength,

      contact.twitterFollowers,

      contact.description || ""

    \]);

    const csvContent \= \[

      headers.join(","),

      ...rows.map(row \=\> row.map(cell \=\> \`"${String(cell).replace(/"/g, '""')}"\`).join(","))

    \].join("\\n");

    const blob \= new Blob(\[csvContent\], { type: "text/csv;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.csv\`;

    link.click();

  };

  const exportToJSON \= () \=\> {

    const jsonContent \= JSON.stringify(sortedAndFilteredContacts, null, 2);

    const blob \= new Blob(\[jsonContent\], { type: "application/json;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.json\`;

    link.click();

  };

  const shouldAnimate \= enableAnimations && \!shouldReduceMotion;

  const containerVariants \= {

    visible: {

      transition: {

        staggerChildren: 0.04,

        delayChildren: 0.1,

      },

    }

  };

  const rowVariants \= {

    hidden: { 

      opacity: 0, 

      y: 20,

      scale: 0.98,

      filter: "blur(4px)" 

    },

    visible: {

      opacity: 1,

      y: 0,

      scale: 1,

      filter: "blur(0px)",

      transition: {

        type: "spring",

        stiffness: 400,

        damping: 25,

        mass: 0.7,

      },

    },

    exit: {

      opacity: 0,

      y: \-10,

      transition: { duration: 0.2 }

    }

  };

  return (

    \<div className={\`w-full max-w-7xl mx-auto ${className}\`}\>

      \<div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"\>

        \<div className="flex items-center gap-2"\>

        \</div\>

        

        \<div className="flex items-center gap-2 flex-wrap"\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowFilterMenu(\!showFilterMenu)}

              className={\`px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md ${filterStrength ? 'ring-2 ring-primary/30' : ''}\`}

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M2 3H14M4 8H12M6 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

              \</svg\>

              Filter

              {filterStrength && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

            \</button\>

            

            {showFilterMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowFilterMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-44 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleFilter(null)}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${\!filterStrength ? 'bg-muted/30' : ''}\`}

                  \>

                    All Connections

                  \</button\>

                  \<div className="h-px bg-border/30 my-1" /\>

                  {\["Very strong", "Good", "Weak", "Very weak"\].map((strength) \=\> (

                    \<button

                      key={strength}

                      onClick={() \=\> handleFilter(strength)}

                      className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 ${filterStrength \=== strength ? 'bg-muted/30' : ''}\`}

                    \>

                      {strength}

                    \</button\>

                  ))}

                \</div\>

              \</\>

            )}

          \</div\>

          

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowSortMenu(\!showSortMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M3 6L6 3L9 6M6 3V13M13 10L10 13L7 10M10 13V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/\>

              \</svg\>

              Sort {sortField && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showSortMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowSortMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-48 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleSort("name")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "name" ? 'bg-muted/30' : ''}\`}

                  \>

                    Name {sortField \=== "name" && \`(${sortOrder \=== "asc" ? "A-Z" : "Z-A"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("connectionStrength")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "connectionStrength" ? 'bg-muted/30' : ''}\`}

                  \>

                    Connection {sortField \=== "connectionStrength" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("twitterFollowers")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "twitterFollowers" ? 'bg-muted/30' : ''}\`}

                  \>

                    Followers {sortField \=== "twitterFollowers" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowExportMenu(\!showExportMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<Download size={14} /\>

              Export

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showExportMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowExportMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-32 bg-background border border-border/50 shadow-lg rounded-md z-20"\>

                  \<button

                    onClick={() \=\> {

                      exportToCSV();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2"

                  \>

                    CSV

                  \</button\>

                  \<button

                    onClick={() \=\> {

                      exportToJSON();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 border-t border-border/30"

                  \>

                    JSON

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

        \</div\>

      \</div\>

      \<div className="bg-background border border-border/50 overflow-hidden rounded-lg relative"\>

        \<div className="overflow-x-auto"\>

          \<div className="min-w-\[1100px\]"\>

            \<div 

              className="px-3 py-3 text-xs font-medium text-muted-foreground/60 bg-muted/5 border-b border-border/30 text-left"

              style={{

                display: 'grid',

                gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                columnGap: '0px'

              }}

            \>

              \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                \<input 

                  type="checkbox" 

                  className="w-4 h-4 rounded border-border/40 cursor-pointer"

                  style={mounted ? {

                    accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                  } : {}}

                  checked={paginatedContacts.length \> 0 && selectedContacts.length \=== paginatedContacts.length}

                  onChange={handleSelectAll}

                /\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>{title}\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 8L6 5L10 9L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Connection Streng...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M2 2H4M2 8H6M2 14H8M10 2V14M14 4V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Twitter Follo...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M2 6L8 9L14 6" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>Email Addresses\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 3H13M3 8H13M3 13H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Description\</span\>

              \</div\>

              \<div className="flex items-center justify-center px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-30"\>

                  \<circle cx="8" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="13" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="3" cy="8" r="1" fill="currentColor"/\>

                \</svg\>

              \</div\>

            \</div\>

            \<AnimatePresence mode="wait"\>

              \<motion.div

                key={\`page-${currentPage}\`}

                variants={shouldAnimate ? containerVariants : {}}

                initial={shouldAnimate ? "hidden" : "visible"}

                animate="visible"

              \>

                {paginatedContacts.map((contact) \=\> (

                  \<motion.div key={contact.id} variants={shouldAnimate ? rowVariants : {}}\>

                    \<div

                      className={\`px-3 py-3.5 group relative transition-all duration-150 border-b border-border/20 ${

                        selectedContacts.includes(contact.id)

                          ? "bg-muted/30" 

                          : "bg-muted/5 hover:bg-muted/20"

                      }\`}

                      style={{

                        display: 'grid',

                        gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                        columnGap: '0px',

                        alignItems: 'center'

                      }}

                    \>

                      \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                        \<input 

                          type="checkbox" 

                          className="w-4 h-4 rounded border-border/40 cursor-pointer"

                          style={mounted ? {

                            accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                          } : {}}

                          checked={selectedContacts.includes(contact.id)}

                          onChange={() \=\> handleContactSelect(contact.id)}

                        /\>

                      \</div\>

                      \<div className="flex items-center gap-2 min-w-0 border-r border-border/20 px-3"\>

                        \<div className="inline-flex items-center gap-2 px-2 py-1 bg-muted/30 rounded-full"\>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-50 flex-shrink-0"\>

                            \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                            \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                          \</svg\>

                          \<div className="min-w-0"\>

                            \<div className="text-sm text-foreground truncate"\>{contact.name}\</div\>

                          \</div\>

                        \</div\>

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        {(() \=\> {

                          const { bgColor, textColor, dotColor } \= getStrengthColor(contact.connectionStrength);

                          return (

                            \<div className={\`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium ${bgColor} ${textColor} rounded-md\`}\>

                              {contact.connectionStrength \=== "Very strong" ? (

                                \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                  \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                                \</svg\>

                              ) : (

                                \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                              )}

                              {contact.connectionStrength}

                            \</div\>

                          );

                        })()}

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        \<span className="text-sm text-foreground/80"\>

                          {contact.twitterFollowers.toLocaleString()}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<a 

                          href={\`mailto:${contact.email}\`}

                          className="text-sm text-blue-500 hover:text-blue-600 truncate"

                          onClick={(e) \=\> e.stopPropagation()}

                        \>

                          {contact.email}

                        \</a\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<span className="text-sm text-muted-foreground/80 truncate"\>

                          {contact.description || "—"}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center justify-center px-3"\>

                        \<button

                          onClick={() \=\> setSelectedContactDetail(contact)}

                          className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity cursor-pointer"

                        \>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                            \<circle cx="8" cy="3" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="8" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="13" r="1.5" fill="currentColor"/\>

                          \</svg\>

                        \</button\>

                      \</div\>

                    \</div\>

                  \</motion.div\>

                ))}

              \</motion.div\>

            \</AnimatePresence\>

          \</div\>

        \</div\>

        \<AnimatePresence\>

          {selectedContactDetail && (

            \<motion.div

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              transition={{ duration: 0.2 }}

              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center z-10"

              onClick={() \=\> setSelectedContactDetail(null)}

            \>

              \<motion.div

                initial={{ scale: 0.8, opacity: 0, y: 20 }}

                animate={{ scale: 1, opacity: 1, y: 0 }}

                exit={{ scale: 0.8, opacity: 0, y: 20 }}

                transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}

                className="bg-card border border-border rounded-xl p-6 mx-6 shadow-lg relative max-w-md w-full"

                onClick={(e) \=\> e.stopPropagation()}

              \>

                \<button

                  onClick={() \=\> setSelectedContactDetail(null)}

                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-muted/50 hover:bg-muted/70 flex items-center justify-center transition-colors"

                \>

                  \<X className="w-3 h-3 text-muted-foreground" /\>

                \</button\>

                \<div className="space-y-4"\>

                  \<div className="flex items-center gap-3"\>

                    \<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"\>

                      \<User className="w-6 h-6 text-primary" /\>

                    \</div\>

                    \<div\>

                      \<h3 className="text-lg font-semibold text-foreground"\>

                        {selectedContactDetail.name}

                      \</h3\>

                      {(() \=\> {

                        const { bgColor, textColor, dotColor } \= getStrengthColor(selectedContactDetail.connectionStrength);

                        return (

                          \<div className={\`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${bgColor} ${textColor} rounded-md mt-1\`}\>

                            {selectedContactDetail.connectionStrength \=== "Very strong" ? (

                              \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                              \</svg\>

                            ) : (

                              \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                            )}

                            {selectedContactDetail.connectionStrength}

                          \</div\>

                        );

                      })()}

                    \</div\>

                  \</div\>

                  \<div className="space-y-3"\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Mail className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Email\</span\>

                      \</div\>

                      \<a 

                        href={\`mailto:${selectedContactDetail.email}\`}

                        className="text-sm text-blue-500 hover:text-blue-600"

                      \>

                        {selectedContactDetail.email}

                      \</a\>

                    \</div\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Twitter className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Twitter Followers\</span\>

                      \</div\>

                      \<p className="text-sm font-medium text-foreground"\>

                        {selectedContactDetail.twitterFollowers.toLocaleString()}

                      \</p\>

                    \</div\>

                    {selectedContactDetail.description && (

                      \<div\>

                        \<div className="flex items-center gap-1.5 mb-1"\>

                          \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Description\</span\>

                        \</div\>

                        \<p className="text-sm text-muted-foreground"\>

                          {selectedContactDetail.description}

                        \</p\>

                      \</div\>

                    )}

                  \</div\>

                  \<div className="pt-3 border-t border-border/50"\>

                    \<motion.button

                      whileHover={{ scale: 1.02 }}

                      whileTap={{ scale: 0.98 }}

                      className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-medium transition-colors"

                      onClick={() \=\> {

                        window.location.href \= \`mailto:${selectedContactDetail.email}\`;

                      }}

                    \>

                      Send Email

                    \</motion.button\>

                  \</div\>

                \</div\>

              \</motion.div\>

            \</motion.div\>

          )}

        \</AnimatePresence\>

      \</div\>

      {totalPages \> 1 && (

        \<div className="mt-4 flex items-center justify-between px-2"\>

          \<div className="text-xs text-muted-foreground/70"\>

            Page {currentPage} of {totalPages} • {sortedAndFilteredContacts.length} contacts

          \</div\>

          

          \<div className="flex gap-1.5"\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.max(1, prev \- 1))}

              disabled={currentPage \=== 1}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Previous

            \</button\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.min(totalPages, prev \+ 1))}

              disabled={currentPage \=== totalPages}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Next

            \</button\>

          \</div\>

        \</div\>

      )}

    \</div\>

  );

}

# Sales \- Appointments

pada bagian appointment types, tambahkan di card, bisa copy link / menuju link booking untuk booking schedule, dan jika dipaste tampilan akan menjadi seperti ini  
"use client"

import { useState } from "react"  
import { ChevronLeft, ChevronRight, Clock, Globe, Video } from "lucide-react"  
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"  
import { Button } from "@/components/ui/button"  
import { cn } from "@/lib/utils"

interface TimeSlot {  
  time: string  
  available: boolean  
}

interface AvailableDate {  
  date: number  
  hasSlots: boolean  
}

export interface AppointmentSchedulerProps {  
  userName: string  
  userAvatar?: string  
  meetingTitle: string  
  meetingType: string  
  duration: string  
  timezone: string  
  availableDates: AvailableDate\[\]  
  timeSlots: TimeSlot\[\]  
  onDateSelect?: (date: number) \=\> void  
  onTimeSelect?: (time: string) \=\> void  
  onTimezoneChange?: (timezone: string) \=\> void  
  brandName?: string  
}

export function AppointmentScheduler({  
  userName,  
  userAvatar,  
  meetingTitle,  
  meetingType,  
  duration,  
  timezone,  
  availableDates,  
  timeSlots,  
  onDateSelect,  
  onTimeSelect,  
  onTimezoneChange,  
  brandName \= "Cal.com",  
}: AppointmentSchedulerProps) {  
  const now \= new Date()  
  const \[currentMonth, setCurrentMonth\] \= useState(now.getMonth())  
  const \[currentYear, setCurrentYear\] \= useState(now.getFullYear())  
  const \[selectedDate, setSelectedDate\] \= useState(15)  
  const \[selectedTime, setSelectedTime\] \= useState("15:30")  
  const \[timeFormat, setTimeFormat\] \= useState\<"12h" | "24h"\>("12h")

  const monthNames \= \[  
    "January",  
    "February",  
    "March",  
    "April",  
    "May",  
    "June",  
    "July",  
    "August",  
    "September",  
    "October",  
    "November",  
    "December",  
  \]

  const dayNames \= \["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"\]

  const getDaysInMonth \= (month: number, year: number) \=\> {  
    return new Date(year, month \+ 1, 0).getDate()  
  }

  const getFirstDayOfMonth \= (month: number, year: number) \=\> {  
    return new Date(year, month, 1).getDay()  
  }

  const handlePrevMonth \= () \=\> {  
    if (currentMonth \=== 0\) {  
      setCurrentMonth(11)  
      setCurrentYear(currentYear \- 1\)  
    } else {  
      setCurrentMonth(currentMonth \- 1\)  
    }  
  }

  const handleNextMonth \= () \=\> {  
    if (currentMonth \=== 11\) {  
      setCurrentMonth(0)  
      setCurrentYear(currentYear \+ 1\)  
    } else {  
      setCurrentMonth(currentMonth \+ 1\)  
    }  
  }

  const handleDateClick \= (date: number) \=\> {  
    const isAvailable \= availableDates.find((d) \=\> d.date \=== date && d.hasSlots)  
    if (isAvailable) {  
      setSelectedDate(date)  
      onDateSelect?.(date)  
    }  
  }

  const handleTimeClick \= (time: string) \=\> {  
    setSelectedTime(time)  
    onTimeSelect?.(time)  
  }

  const daysInMonth \= getDaysInMonth(currentMonth, currentYear)  
  const firstDay \= getFirstDayOfMonth(currentMonth, currentYear)

  const calendarDays \= \[\]  
  for (let i \= 0; i \< firstDay; i++) {  
    calendarDays.push(null)  
  }  
  for (let i \= 1; i \<= daysInMonth; i++) {  
    calendarDays.push(i)  
  }

  const getSelectedDayName \= () \=\> {  
    const date \= new Date(currentYear, currentMonth, selectedDate)  
    return date.toLocaleDateString("en-US", { weekday: "short" })  
  }

  const getSelectedDateFormatted \= () \=\> {  
    const date \= new Date(currentYear, currentMonth, selectedDate)  
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })  
  }

  const formatTime \= (time: string) \=\> {  
    if (timeFormat \=== "24h") return time

    const \[hours, minutes\] \= time.split(":")  
    const hour \= Number.parseInt(hours)  
    const ampm \= hour \>= 12 ? "PM" : "AM"  
    const hour12 \= hour % 12 || 12  
    return \`${hour12}:${minutes} ${ampm}\`  
  }

  return (  
    \<div className="flex flex-col lg:flex-row w-full max-w-5xl gap-0 rounded-xl border border-border bg-card overflow-hidden shadow-2xl"\>  
      {/\* Left Panel \- Meeting Info \*/}  
      \<div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-border bg-card p-6 space-y-6"\>  
        \<div className="flex items-center gap-3 animate-fade-in"\>  
          \<Avatar className="h-10 w-10"\>  
            \<AvatarImage src={userAvatar || "/placeholder.svg"} alt={userName} /\>  
            \<AvatarFallback\>{userName.charAt(0)}\</AvatarFallback\>  
          \</Avatar\>  
          \<span className="text-sm text-muted-foreground"\>{userName}\</span\>  
        \</div\>

        \<div className="space-y-4 animate-fade-in animate-delay-100"\>  
          \<h2 className="text-2xl font-semibold text-foreground"\>{meetingTitle}\</h2\>

          \<div className="space-y-3 text-sm text-muted-foreground"\>  
            \<div className="flex items-center gap-2"\>  
              \<Video className="h-4 w-4" /\>  
              \<span\>{meetingType}\</span\>  
            \</div\>

            \<div className="flex items-center gap-2"\>  
              \<Clock className="h-4 w-4" /\>  
              \<span\>{duration}\</span\>  
            \</div\>

            \<div className="flex items-center gap-2"\>  
              \<Globe className="h-4 w-4" /\>  
              \<button  
                className="flex items-center gap-1 hover:text-foreground transition-colors"  
                onClick={() \=\> onTimezoneChange?.(timezone)}  
              \>  
                \<span\>{timezone}\</span\>  
                \<ChevronRight className="h-3 w-3" /\>  
              \</button\>  
            \</div\>  
          \</div\>  
        \</div\>  
      \</div\>

      {/\* Center Panel \- Calendar \*/}  
      \<div className="flex-1 p-4 md:p-6"\>  
        \<div className="space-y-4"\>  
          {/\* Month Navigation \*/}  
          \<div className="flex items-center justify-between animate-fade-in"\>  
            \<h3 className="text-lg font-medium text-foreground"\>  
              {monthNames\[currentMonth\]} \<span className="text-muted-foreground"\>{currentYear}\</span\>  
            \</h3\>  
            \<div className="flex gap-2"\>  
              \<Button variant="ghost" size="icon" className="h-8 w-8" onClick={handlePrevMonth}\>  
                \<ChevronLeft className="h-4 w-4" /\>  
              \</Button\>  
              \<Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleNextMonth}\>  
                \<ChevronRight className="h-4 w-4" /\>  
              \</Button\>  
            \</div\>  
          \</div\>

          {/\* Calendar Grid \*/}  
          \<div className="grid grid-cols-7 gap-2"\>  
            {/\* Day Headers \*/}  
            {dayNames.map((day) \=\> (  
              \<div key={day} className="text-center text-xs font-medium text-muted-foreground py-2"\>  
                {day}  
              \</div\>  
            ))}

            {/\* Calendar Days \*/}  
            {calendarDays.map((day, index) \=\> {  
              if (day \=== null) {  
                return \<div key={\`empty-${index}\`} /\>  
              }

              const isAvailable \= availableDates.find((d) \=\> d.date \=== day && d.hasSlots)  
              const isSelected \= day \=== selectedDate  
              const hasIndicator \= isAvailable && \!isSelected

              return (  
                \<button  
                  key={day}  
                  onClick={() \=\> handleDateClick(day)}  
                  disabled={\!isAvailable}  
                  className={cn(  
                    "relative h-12 rounded-lg text-sm font-medium transition-all duration-200",  
                    "hover:scale-105 active:scale-95",  
                    isSelected && "bg-primary text-primary-foreground shadow-lg scale-105",  
                    \!isSelected && isAvailable && "bg-secondary/50 text-foreground hover:bg-secondary",  
                    \!isAvailable && "text-muted-foreground/40 cursor-not-allowed",  
                    "animate-fade-in",  
                  )}  
                  style={{  
                    animationDelay: \`${index \* 10}ms\`,  
                  }}  
                \>  
                  {day}  
                  {hasIndicator && (  
                    \<span className="absolute bottom-1 left-1/2 \-translate-x-1/2 h-1 w-1 rounded-full bg-foreground" /\>  
                  )}  
                \</button\>  
              )  
            })}  
          \</div\>  
        \</div\>  
      \</div\>

      {/\* Right Panel \- Time Slots \*/}  
      \<div className="w-full lg:w-72 border-t lg:border-t-0 lg:border-l border-border bg-card p-6 flex flex-col"\>  
        \<div className="flex items-center justify-between animate-fade-in mb-4"\>  
          \<div className="text-sm"\>  
            \<span className="font-medium text-foreground"\>{getSelectedDayName()}\</span\>  
            \<span className="text-muted-foreground"\>, {getSelectedDateFormatted()}\</span\>  
          \</div\>  
          \<div className="flex gap-1 rounded-lg bg-secondary p-1"\>  
            \<button  
              onClick={() \=\> setTimeFormat("12h")}  
              className={cn(  
                "px-2 py-1 text-xs font-medium rounded transition-colors",  
                timeFormat \=== "12h" ? "bg-background text-foreground" : "text-muted-foreground hover:text-foreground",  
              )}  
            \>  
              12h  
            \</button\>  
            \<button  
              onClick={() \=\> setTimeFormat("24h")}  
              className={cn(  
                "px-2 py-1 text-xs font-medium rounded transition-colors",  
                timeFormat \=== "24h" ? "bg-background text-foreground" : "text-muted-foreground hover:text-foreground",  
              )}  
            \>  
              24h  
            \</button\>  
          \</div\>  
        \</div\>

        {/\* Time Slots \*/}  
        \<div className="space-y-2 overflow-y-auto pr-2 scrollbar-thin max-h-\[400px\] lg:max-h-\[500px\]"\>  
          {timeSlots.map((slot, index) \=\> {  
            const isSelected \= slot.time \=== selectedTime  
            return (  
              \<button  
                key={slot.time}  
                onClick={() \=\> handleTimeClick(slot.time)}  
                disabled={\!slot.available}  
                className={cn(  
                  "w-full py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200",  
                  "hover:scale-\[1.02\] active:scale-\[0.98\]",  
                  isSelected && "bg-primary text-primary-foreground shadow-lg scale-\[1.02\]",  
                  \!isSelected && slot.available && "bg-secondary/50 text-foreground hover:bg-secondary",  
                  \!slot.available && "text-muted-foreground/40 cursor-not-allowed",  
                  "animate-fade-in",  
                )}  
                style={{  
                  animationDelay: \`${index \* 30}ms\`,  
                }}  
              \>  
                {formatTime(slot.time)}  
              \</button\>  
            )  
          })}  
        \</div\>

        \<div className="pt-4 mt-4 border-t border-border animate-fade-in animate-delay-300"\>  
          \<p className="text-xs text-muted-foreground text-right"\>powered by {brandName}\</p\>  
        \</div\>  
      \</div\>  
    \</div\>  
  )  
}

# Perlu document khusu penjelasan

tidak paham workflownya, perlu penjelasn khusu detai flownya, secara mudah, buat dokumen khusus untuk ini

pada fitur:

- sales & billing (all)  
- finance real margin (data ddidapet dari mana di digunakan untuk apa)  
- workspace (all)

# Finance \- Payroll

gabungkan payroll runs dan employee, lalu tambahkan tab activity didalamnya, berisi list kolom

search filter date picker (seperti pada halaman dashboard)

| Periode | Pay date | Karyawan | Gross | Net | Status |  |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| Jun 2026 | Jun 18, 2026 | 6 | Rp 60.500.000 | Rp 55.775.000 | Draft | Buka |

Aku berikan kodingan, tiru bungkus tablenya, kolom checklist pada table, interaksi, button filter, sort, export, pagination

"use client";

import { useState, useEffect, useMemo } from "react";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

import { useTheme } from "next-themes";

import { Download, ChevronDown, X, Mail, Twitter, User } from "lucide-react";

export interface Contact {

  id: string;

  name: string;

  email: string;

  connectionStrength: "Very weak" | "Weak" | "Good" | "Very strong";

  twitterFollowers: number;

  description?: string;

}

interface ContactsTableProps {

  title?: string;

  contacts?: Contact\[\];

  onContactSelect?: (contactId: string) \=\> void;

  className?: string;

  enableAnimations?: boolean;

}

const defaultContacts: Contact\[\] \= \[

  {

    id: "1",

    name: "Pierre from Claap",

    email: "pierre@claap.io",

    connectionStrength: "Weak",

    twitterFollowers: 2400,

    description: "Tech entrepreneur and investor"

  },

  {

    id: "2",

    name: "HardwareSavvy",

    email: "hardwaresavvy+andr...",

    connectionStrength: "Very strong",

    twitterFollowers: 8900,

    description: "Hardware specialist"

  },

  {

    id: "3",

    name: "Voiceform",

    email: "harrison@voiceform.c...",

    connectionStrength: "Good",

    twitterFollowers: 5200,

    description: "Voice technology expert"

  },

  {

    id: "4",

    name: "Marketer Milk",

    email: "hi@marketmilk.com",

    connectionStrength: "Good",

    twitterFollowers: 6100,

    description: "Marketing strategist"

  },

  {

    id: "5",

    name: "Allen from CAST AI",

    email: "allen@mail.cast.ai",

    connectionStrength: "Weak",

    twitterFollowers: 3300,

    description: "AI infrastructure lead"

  },

  {

    id: "6",

    name: "Marija Krasnovskytė",

    email: "marija@cast.ai",

    connectionStrength: "Very weak",

    twitterFollowers: 1800,

    description: "Technical advisor"

  },

  {

    id: "7",

    name: "eryn@basistheory.com",

    email: "eryn@basistheory.com",

    connectionStrength: "Very weak",

    twitterFollowers: 2100,

    description: "Security specialist"

  },

  {

    id: "8",

    name: "Brad Patterson",

    email: "brad@basistheory.com",

    connectionStrength: "Good",

    twitterFollowers: 4500,

    description: "Product manager"

  },

  {

    id: "9",

    name: "Sarah Chen",

    email: "sarah.chen@techvault.com",

    connectionStrength: "Very strong",

    twitterFollowers: 12400,

    description: "CEO and founder"

  },

  {

    id: "10",

    name: "David Rodriguez",

    email: "david.rodriguez@innovate.io",

    connectionStrength: "Good",

    twitterFollowers: 7800,

    description: "Lead developer"

  },

  {

    id: "11",

    name: "Emily Watson",

    email: "emily.watson@future.co",

    connectionStrength: "Weak",

    twitterFollowers: 3900,

    description: "Marketing director"

  },

  {

    id: "12",

    name: "James Mitchell",

    email: "james@buildit.dev",

    connectionStrength: "Very strong",

    twitterFollowers: 9200,

    description: "Architect and advisor"

  },

  {

    id: "13",

    name: "Lisa Anderson",

    email: "lisa.anderson@ventures.com",

    connectionStrength: "Good",

    twitterFollowers: 5600,

    description: "Venture investor"

  },

  {

    id: "14",

    name: "Michael Zhang",

    email: "michael@cloudtech.ai",

    connectionStrength: "Weak",

    twitterFollowers: 4100,

    description: "Infrastructure engineer"

  },

  {

    id: "15",

    name: "Jennifer Lee",

    email: "jen@designsystem.io",

    connectionStrength: "Very strong",

    twitterFollowers: 11200,

    description: "Design system lead"

  },

  {

    id: "16",

    name: "Robert Chang",

    email: "robert.chang@quantify.co",

    connectionStrength: "Good",

    twitterFollowers: 6800,

    description: "Analytics expert"

  },

  {

    id: "17",

    name: "Amanda Pierce",

    email: "amanda@growthlab.com",

    connectionStrength: "Weak",

    twitterFollowers: 2900,

    description: "Growth consultant"

  },

  {

    id: "18",

    name: "Christopher Hayes",

    email: "chris.hayes@webscale.io",

    connectionStrength: "Very strong",

    twitterFollowers: 13500,

    description: "Platform engineer"

  },

  {

    id: "19",

    name: "Victoria Moore",

    email: "victoria@datasync.com",

    connectionStrength: "Good",

    twitterFollowers: 7100,

    description: "Data scientist"

  },

  {

    id: "20",

    name: "Nicholas Brown",

    email: "nick@apibase.dev",

    connectionStrength: "Very weak",

    twitterFollowers: 1500,

    description: "API developer"

  },

  {

    id: "21",

    name: "Rebecca Sullivan",

    email: "rebecca.s@innovationlab.io",

    connectionStrength: "Good",

    twitterFollowers: 8300,

    description: "Innovation strategist"

  },

  {

    id: "22",

    name: "Thomas Wright",

    email: "thomas@blockchain.tech",

    connectionStrength: "Weak",

    twitterFollowers: 3700,

    description: "Blockchain developer"

  },

  {

    id: "23",

    name: "Maria Garcia",

    email: "maria.garcia@futuretech.com",

    connectionStrength: "Very strong",

    twitterFollowers: 10800,

    description: "Tech evangelist"

  },

  {

    id: "24",

    name: "Daniel Park",

    email: "daniel@smartsolutions.ai",

    connectionStrength: "Good",

    twitterFollowers: 6400,

    description: "Solutions architect"

  },

  {

    id: "25",

    name: "Sophie Laurent",

    email: "sophie.laurent@design.co",

    connectionStrength: "Weak",

    twitterFollowers: 4200,

    description: "UX lead"

  }

\];

type SortField \= "name" | "connectionStrength" | "twitterFollowers";

type SortOrder \= "asc" | "desc";

export function ContactsTable({

  title \= "Person",

  contacts: initialContacts \= defaultContacts,

  onContactSelect,

  className \= "",

  enableAnimations \= true

}: ContactsTableProps \= {}) {

  const \[selectedContacts, setSelectedContacts\] \= useState\<string\[\]\>(\[\]);

  const \[mounted, setMounted\] \= useState(false);

  const \[currentPage, setCurrentPage\] \= useState(1);

  const \[sortField, setSortField\] \= useState\<SortField | null\>(null);

  const \[sortOrder, setSortOrder\] \= useState\<SortOrder\>("asc");

  const \[showSortMenu, setShowSortMenu\] \= useState(false);

  const \[showFilterMenu, setShowFilterMenu\] \= useState(false);

  const \[showExportMenu, setShowExportMenu\] \= useState(false);

  const \[filterStrength, setFilterStrength\] \= useState\<string | null\>(null);

  const \[selectedContactDetail, setSelectedContactDetail\] \= useState\<Contact | null\>(null);

  const shouldReduceMotion \= useReducedMotion();

  const { theme } \= useTheme();

  const isDark \= theme \=== "dark";

  const ITEMS\_PER\_PAGE \= 10;

  useEffect(() \=\> {

    setMounted(true);

  }, \[\]);

  const handleContactSelect \= (contactId: string) \=\> {

    setSelectedContacts(prev \=\> {

      if (prev.includes(contactId)) {

        return prev.filter(id \=\> id \!== contactId);

      } else {

        return \[...prev, contactId\];

      }

    });

    if (onContactSelect) {

      onContactSelect(contactId);

    }

  };

  const handleSelectAll \= () \=\> {

    if (selectedContacts.length \=== paginatedContacts.length) {

      setSelectedContacts(\[\]);

    } else {

      setSelectedContacts(paginatedContacts.map(c \=\> c.id));

    }

  };

  const handleSort \= (field: SortField) \=\> {

    if (sortField \=== field) {

      setSortOrder(sortOrder \=== "asc" ? "desc" : "asc");

    } else {

      setSortField(field);

      setSortOrder("asc");

    }

    setShowSortMenu(false);

    setCurrentPage(1);

  };

  const handleFilter \= (strength: string | null) \=\> {

    setFilterStrength(strength);

    setShowFilterMenu(false);

    setCurrentPage(1);

  };

  const sortedAndFilteredContacts \= useMemo(() \=\> {

    let filtered \= \[...initialContacts\];

    if (filterStrength) {

      filtered \= filtered.filter(c \=\> c.connectionStrength \=== filterStrength);

    }

    if (\!sortField) {

      return filtered;

    }

    const sorted \= filtered.sort((a, b) \=\> {

      let aVal: string | number \= a\[sortField\];

      let bVal: string | number \= b\[sortField\];

      if (sortField \=== "connectionStrength") {

        const strengthMap \= {

          "Very weak": 0,

          "Weak": 1,

          "Good": 2,

          "Very strong": 3

        };

        aVal \= strengthMap\[aVal as keyof typeof strengthMap\];

        bVal \= strengthMap\[bVal as keyof typeof strengthMap\];

      }

      if (aVal \< bVal) return sortOrder \=== "asc" ? \-1 : 1;

      if (aVal \> bVal) return sortOrder \=== "asc" ? 1 : \-1;

      return 0;

    });

    return sorted;

  }, \[initialContacts, sortField, sortOrder, filterStrength\]);

  const paginatedContacts \= useMemo(() \=\> {

    const startIdx \= (currentPage \- 1\) \* ITEMS\_PER\_PAGE;

    return sortedAndFilteredContacts.slice(startIdx, startIdx \+ ITEMS\_PER\_PAGE);

  }, \[sortedAndFilteredContacts, currentPage\]);

  const totalPages \= Math.ceil(sortedAndFilteredContacts.length / ITEMS\_PER\_PAGE);

  const getStrengthColor \= (strength: string) \=\> {

    if (\!mounted) {

      const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

        "Very weak": {

          bgColor: "bg-red-500/10",

          borderColor: "border-red-500/30",

          textColor: "text-red-400",

          dotColor: "bg-red-400"

        },

        "Weak": {

          bgColor: "bg-orange-500/10",

          borderColor: "border-orange-500/30",

          textColor: "text-orange-400",

          dotColor: "bg-orange-400"

        },

        "Good": {

          bgColor: "bg-blue-500/10",

          borderColor: "border-blue-500/30",

          textColor: "text-blue-400",

          dotColor: "bg-blue-400"

        },

        "Very strong": {

          bgColor: "bg-green-500/10",

          borderColor: "border-green-500/30",

          textColor: "text-green-400",

          dotColor: "bg-green-400"

        }

      };

      return strengthMap\[strength\];

    }

    const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

      "Very weak": {

        bgColor: isDark ? "bg-red-500/10" : "bg-red-50",

        borderColor: isDark ? "border-red-500/30" : "border-red-200",

        textColor: isDark ? "text-red-400" : "text-red-600",

        dotColor: isDark ? "bg-red-400" : "bg-red-600"

      },

      "Weak": {

        bgColor: isDark ? "bg-orange-500/10" : "bg-orange-50",

        borderColor: isDark ? "border-orange-500/30" : "border-orange-200",

        textColor: isDark ? "text-orange-400" : "text-orange-600",

        dotColor: isDark ? "bg-orange-400" : "bg-orange-600"

      },

      "Good": {

        bgColor: isDark ? "bg-blue-500/10" : "bg-blue-50",

        borderColor: isDark ? "border-blue-500/30" : "border-blue-200",

        textColor: isDark ? "text-blue-400" : "text-blue-600",

        dotColor: isDark ? "bg-blue-400" : "bg-blue-600"

      },

      "Very strong": {

        bgColor: isDark ? "bg-green-500/10" : "bg-green-50",

        borderColor: isDark ? "border-green-500/30" : "border-green-200",

        textColor: isDark ? "text-green-400" : "text-green-600",

        dotColor: isDark ? "bg-green-400" : "bg-green-600"

      }

    };

    return strengthMap\[strength\];

  };

  const exportToCSV \= () \=\> {

    const headers \= \["Name", "Email", "Connection Strength", "Twitter Followers", "Description"\];

    const rows \= sortedAndFilteredContacts.map(contact \=\> \[

      contact.name,

      contact.email,

      contact.connectionStrength,

      contact.twitterFollowers,

      contact.description || ""

    \]);

    const csvContent \= \[

      headers.join(","),

      ...rows.map(row \=\> row.map(cell \=\> \`"${String(cell).replace(/"/g, '""')}"\`).join(","))

    \].join("\\n");

    const blob \= new Blob(\[csvContent\], { type: "text/csv;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.csv\`;

    link.click();

  };

  const exportToJSON \= () \=\> {

    const jsonContent \= JSON.stringify(sortedAndFilteredContacts, null, 2);

    const blob \= new Blob(\[jsonContent\], { type: "application/json;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.json\`;

    link.click();

  };

  const shouldAnimate \= enableAnimations && \!shouldReduceMotion;

  const containerVariants \= {

    visible: {

      transition: {

        staggerChildren: 0.04,

        delayChildren: 0.1,

      },

    }

  };

  const rowVariants \= {

    hidden: { 

      opacity: 0, 

      y: 20,

      scale: 0.98,

      filter: "blur(4px)" 

    },

    visible: {

      opacity: 1,

      y: 0,

      scale: 1,

      filter: "blur(0px)",

      transition: {

        type: "spring",

        stiffness: 400,

        damping: 25,

        mass: 0.7,

      },

    },

    exit: {

      opacity: 0,

      y: \-10,

      transition: { duration: 0.2 }

    }

  };

  return (

    \<div className={\`w-full max-w-7xl mx-auto ${className}\`}\>

      \<div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"\>

        \<div className="flex items-center gap-2"\>

        \</div\>

        

        \<div className="flex items-center gap-2 flex-wrap"\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowFilterMenu(\!showFilterMenu)}

              className={\`px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md ${filterStrength ? 'ring-2 ring-primary/30' : ''}\`}

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M2 3H14M4 8H12M6 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

              \</svg\>

              Filter

              {filterStrength && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

            \</button\>

            

            {showFilterMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowFilterMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-44 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleFilter(null)}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${\!filterStrength ? 'bg-muted/30' : ''}\`}

                  \>

                    All Connections

                  \</button\>

                  \<div className="h-px bg-border/30 my-1" /\>

                  {\["Very strong", "Good", "Weak", "Very weak"\].map((strength) \=\> (

                    \<button

                      key={strength}

                      onClick={() \=\> handleFilter(strength)}

                      className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 ${filterStrength \=== strength ? 'bg-muted/30' : ''}\`}

                    \>

                      {strength}

                    \</button\>

                  ))}

                \</div\>

              \</\>

            )}

          \</div\>

          

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowSortMenu(\!showSortMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M3 6L6 3L9 6M6 3V13M13 10L10 13L7 10M10 13V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/\>

              \</svg\>

              Sort {sortField && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showSortMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowSortMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-48 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleSort("name")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "name" ? 'bg-muted/30' : ''}\`}

                  \>

                    Name {sortField \=== "name" && \`(${sortOrder \=== "asc" ? "A-Z" : "Z-A"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("connectionStrength")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "connectionStrength" ? 'bg-muted/30' : ''}\`}

                  \>

                    Connection {sortField \=== "connectionStrength" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("twitterFollowers")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "twitterFollowers" ? 'bg-muted/30' : ''}\`}

                  \>

                    Followers {sortField \=== "twitterFollowers" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowExportMenu(\!showExportMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<Download size={14} /\>

              Export

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showExportMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowExportMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-32 bg-background border border-border/50 shadow-lg rounded-md z-20"\>

                  \<button

                    onClick={() \=\> {

                      exportToCSV();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2"

                  \>

                    CSV

                  \</button\>

                  \<button

                    onClick={() \=\> {

                      exportToJSON();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 border-t border-border/30"

                  \>

                    JSON

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

        \</div\>

      \</div\>

      \<div className="bg-background border border-border/50 overflow-hidden rounded-lg relative"\>

        \<div className="overflow-x-auto"\>

          \<div className="min-w-\[1100px\]"\>

            \<div 

              className="px-3 py-3 text-xs font-medium text-muted-foreground/60 bg-muted/5 border-b border-border/30 text-left"

              style={{

                display: 'grid',

                gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                columnGap: '0px'

              }}

            \>

              \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                \<input 

                  type="checkbox" 

                  className="w-4 h-4 rounded border-border/40 cursor-pointer"

                  style={mounted ? {

                    accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                  } : {}}

                  checked={paginatedContacts.length \> 0 && selectedContacts.length \=== paginatedContacts.length}

                  onChange={handleSelectAll}

                /\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>{title}\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 8L6 5L10 9L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Connection Streng...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M2 2H4M2 8H6M2 14H8M10 2V14M14 4V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Twitter Follo...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M2 6L8 9L14 6" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>Email Addresses\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 3H13M3 8H13M3 13H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Description\</span\>

              \</div\>

              \<div className="flex items-center justify-center px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-30"\>

                  \<circle cx="8" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="13" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="3" cy="8" r="1" fill="currentColor"/\>

                \</svg\>

              \</div\>

            \</div\>

            \<AnimatePresence mode="wait"\>

              \<motion.div

                key={\`page-${currentPage}\`}

                variants={shouldAnimate ? containerVariants : {}}

                initial={shouldAnimate ? "hidden" : "visible"}

                animate="visible"

              \>

                {paginatedContacts.map((contact) \=\> (

                  \<motion.div key={contact.id} variants={shouldAnimate ? rowVariants : {}}\>

                    \<div

                      className={\`px-3 py-3.5 group relative transition-all duration-150 border-b border-border/20 ${

                        selectedContacts.includes(contact.id)

                          ? "bg-muted/30" 

                          : "bg-muted/5 hover:bg-muted/20"

                      }\`}

                      style={{

                        display: 'grid',

                        gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                        columnGap: '0px',

                        alignItems: 'center'

                      }}

                    \>

                      \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                        \<input 

                          type="checkbox" 

                          className="w-4 h-4 rounded border-border/40 cursor-pointer"

                          style={mounted ? {

                            accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                          } : {}}

                          checked={selectedContacts.includes(contact.id)}

                          onChange={() \=\> handleContactSelect(contact.id)}

                        /\>

                      \</div\>

                      \<div className="flex items-center gap-2 min-w-0 border-r border-border/20 px-3"\>

                        \<div className="inline-flex items-center gap-2 px-2 py-1 bg-muted/30 rounded-full"\>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-50 flex-shrink-0"\>

                            \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                            \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                          \</svg\>

                          \<div className="min-w-0"\>

                            \<div className="text-sm text-foreground truncate"\>{contact.name}\</div\>

                          \</div\>

                        \</div\>

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        {(() \=\> {

                          const { bgColor, textColor, dotColor } \= getStrengthColor(contact.connectionStrength);

                          return (

                            \<div className={\`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium ${bgColor} ${textColor} rounded-md\`}\>

                              {contact.connectionStrength \=== "Very strong" ? (

                                \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                  \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                                \</svg\>

                              ) : (

                                \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                              )}

                              {contact.connectionStrength}

                            \</div\>

                          );

                        })()}

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        \<span className="text-sm text-foreground/80"\>

                          {contact.twitterFollowers.toLocaleString()}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<a 

                          href={\`mailto:${contact.email}\`}

                          className="text-sm text-blue-500 hover:text-blue-600 truncate"

                          onClick={(e) \=\> e.stopPropagation()}

                        \>

                          {contact.email}

                        \</a\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<span className="text-sm text-muted-foreground/80 truncate"\>

                          {contact.description || "—"}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center justify-center px-3"\>

                        \<button

                          onClick={() \=\> setSelectedContactDetail(contact)}

                          className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity cursor-pointer"

                        \>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                            \<circle cx="8" cy="3" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="8" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="13" r="1.5" fill="currentColor"/\>

                          \</svg\>

                        \</button\>

                      \</div\>

                    \</div\>

                  \</motion.div\>

                ))}

              \</motion.div\>

            \</AnimatePresence\>

          \</div\>

        \</div\>

        \<AnimatePresence\>

          {selectedContactDetail && (

            \<motion.div

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              transition={{ duration: 0.2 }}

              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center z-10"

              onClick={() \=\> setSelectedContactDetail(null)}

            \>

              \<motion.div

                initial={{ scale: 0.8, opacity: 0, y: 20 }}

                animate={{ scale: 1, opacity: 1, y: 0 }}

                exit={{ scale: 0.8, opacity: 0, y: 20 }}

                transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}

                className="bg-card border border-border rounded-xl p-6 mx-6 shadow-lg relative max-w-md w-full"

                onClick={(e) \=\> e.stopPropagation()}

              \>

                \<button

                  onClick={() \=\> setSelectedContactDetail(null)}

                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-muted/50 hover:bg-muted/70 flex items-center justify-center transition-colors"

                \>

                  \<X className="w-3 h-3 text-muted-foreground" /\>

                \</button\>

                \<div className="space-y-4"\>

                  \<div className="flex items-center gap-3"\>

                    \<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"\>

                      \<User className="w-6 h-6 text-primary" /\>

                    \</div\>

                    \<div\>

                      \<h3 className="text-lg font-semibold text-foreground"\>

                        {selectedContactDetail.name}

                      \</h3\>

                      {(() \=\> {

                        const { bgColor, textColor, dotColor } \= getStrengthColor(selectedContactDetail.connectionStrength);

                        return (

                          \<div className={\`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${bgColor} ${textColor} rounded-md mt-1\`}\>

                            {selectedContactDetail.connectionStrength \=== "Very strong" ? (

                              \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                              \</svg\>

                            ) : (

                              \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                            )}

                            {selectedContactDetail.connectionStrength}

                          \</div\>

                        );

                      })()}

                    \</div\>

                  \</div\>

                  \<div className="space-y-3"\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Mail className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Email\</span\>

                      \</div\>

                      \<a 

                        href={\`mailto:${selectedContactDetail.email}\`}

                        className="text-sm text-blue-500 hover:text-blue-600"

                      \>

                        {selectedContactDetail.email}

                      \</a\>

                    \</div\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Twitter className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Twitter Followers\</span\>

                      \</div\>

                      \<p className="text-sm font-medium text-foreground"\>

                        {selectedContactDetail.twitterFollowers.toLocaleString()}

                      \</p\>

                    \</div\>

                    {selectedContactDetail.description && (

                      \<div\>

                        \<div className="flex items-center gap-1.5 mb-1"\>

                          \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Description\</span\>

                        \</div\>

                        \<p className="text-sm text-muted-foreground"\>

                          {selectedContactDetail.description}

                        \</p\>

                      \</div\>

                    )}

                  \</div\>

                  \<div className="pt-3 border-t border-border/50"\>

                    \<motion.button

                      whileHover={{ scale: 1.02 }}

                      whileTap={{ scale: 0.98 }}

                      className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-medium transition-colors"

                      onClick={() \=\> {

                        window.location.href \= \`mailto:${selectedContactDetail.email}\`;

                      }}

                    \>

                      Send Email

                    \</motion.button\>

                  \</div\>

                \</div\>

              \</motion.div\>

            \</motion.div\>

          )}

        \</AnimatePresence\>

      \</div\>

      {totalPages \> 1 && (

        \<div className="mt-4 flex items-center justify-between px-2"\>

          \<div className="text-xs text-muted-foreground/70"\>

            Page {currentPage} of {totalPages} • {sortedAndFilteredContacts.length} contacts

          \</div\>

          

          \<div className="flex gap-1.5"\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.max(1, prev \- 1))}

              disabled={currentPage \=== 1}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Previous

            \</button\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.min(totalPages, prev \+ 1))}

              disabled={currentPage \=== totalPages}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Next

            \</button\>

          \</div\>

        \</div\>

      )}

    \</div\>

  );

}

# Chat

aku mengambil referensi slack, tiru bagian cara pembungkusan kontainer

Requirements:

### **Layout Structure**

Build a 3-column layout:

#### **1\. Primary Sidebar (Left Navigation)**

Width: \~72px

Contains:

* Logo at the top  
* Main navigation icons  
  * Home  
  * Messages  
  * Activity  
  * Files  
  * More  
* User avatar at the bottom

Behavior:

* Fixed position  
* Full viewport height  
* Icon-only navigation  
* Active item highlight

---

#### **2\. Secondary Sidebar (Workspace Navigation)**

Width: \~320px

Contains:

* Workspace title and actions  
* Navigation sections  
* Channel list  
* Direct messages list  
* Apps section

Sections:

* Threads  
* Huddles  
* Drafts & Sent  
* Directories  
* Starred  
* Channels  
* Direct Messages  
* Apps

Behavior:

* Fixed height  
* Independent scrolling  
* Sticky header  
* Selected channel state

---

#### **3\. Chat Content Area**

Fill remaining width

Structure:

##### **Header**

Contains:

* Channel title  
* Channel description  
* Member count  
* Search button  
* Notification button  
* Settings menu

Sticky on top.

---

##### **Message Area**

Contains:

* User avatar  
* User name  
* Timestamp  
* Message content

Support:

* Long message threads  
* Rich text formatting  
* Reactions  
* Hover actions

Scrollable independently.

---

##### **Composer Area**

Sticky at bottom.

Contains:

* Rich text toolbar  
* Attachment button  
* Emoji button  
* Mention button  
* Video call button  
* Voice button  
* Message input  
* Send button

---

### **Styling**

Design style:

* Modern SaaS application  
* Slack-inspired  
* Clean enterprise UI  
* Large readable typography  
* Soft shadows  
* Rounded corners

---

### **Layout Behavior**

* Primary sidebar fixed  
* Secondary sidebar fixed  
* Chat area scrollable  
* Header sticky  
* Composer sticky

---

### **Responsive**

Desktop-first.

Support:

* 1440px+  
* 1280px  
* 1024px

---

### **Deliverables**

Build only:

* Primary Sidebar  
* Secondary Sidebar  
* Chat Layout Container

Do not build backend functionality.

Use realistic placeholder content.

Focus on matching the layout hierarchy, spacing, proportions, and visual structure of the reference image.

pada bagian kolom chat buat seperti ini  
"use client";

import {  
  Copy,  
  Flag,  
  MoreHorizontal,  
  MoreVertical,  
  Reply,  
  Trash2,  
  UserMinus2,  
} from "lucide-react";  
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";  
import { Button } from "@/components/ui/button";  
import { Card, CardContent, CardHeader } from "@/components/ui/card";  
import {  
  DropdownMenu,  
  DropdownMenuContent,  
  DropdownMenuTrigger,  
} from "@/components/ui/dropdown-menu";  
import { ScrollArea } from "@/components/ui/scroll-area";  
import { cn } from "@/lib/utils";

const DEMO\_USER \= {  
  id: "user-123",  
  name: "You",  
  avatar: "https://api.dicebear.com/9.x/glass/svg?seed=you",  
};

type StatusType \= "online" | "dnd" | "offline";  
const DEMO\_OTHER \= {  
  id: "user-456",  
  name: "Alice",  
  avatar: "https://api.dicebear.com/9.x/glass/svg?seed=alice",  
  status: "online" as StatusType,  
};

const STATUS\_COLORS: Record\<StatusType, string\> \= {  
  online: "bg-green-500",  
  dnd: "bg-red-500",  
  offline: "bg-gray-400",  
};

function StatusBadge({ status }: { status: StatusType }) {  
  return (  
    \<span  
      aria-label={status}  
      className={cn(  
        "inline-block size-3 rounded-full border-2 border-background",  
        STATUS\_COLORS\[status\]  
      )}  
      title={status.charAt(0).toUpperCase() \+ status.slice(1)}  
    /\>  
  );  
}

const DEMO\_MESSAGES \= \[  
  { id: 1, text: "Hey there\! 👋", sender: DEMO\_OTHER, time: "09:00" },  
  { id: 2, text: "Hi Alice\! How are you?", sender: DEMO\_USER, time: "09:01" },  
  {  
    id: 3,  
    text: "I'm good, thanks\! Have you checked out hextaui.com?",  
    sender: DEMO\_OTHER,  
    time: "09:02",  
  },  
  { id: 4, text: "Not yet\! What is it?", sender: DEMO\_USER, time: "09:03" },  
  {  
    id: 5,  
    text: "It's a modern UI component library. Super easy to use\!",  
    sender: DEMO\_OTHER,  
    time: "09:04",  
  },  
  {  
    id: 6,  
    text: "That sounds cool. Does it have ready-made blocks?",  
    sender: DEMO\_USER,  
    time: "09:05",  
  },  
  {  
    id: 7,  
    text: "Yes\! Tons of blocks and beautiful primitives. You can just copy and paste.",  
    sender: DEMO\_OTHER,  
    time: "09:06",  
  },  
  { id: 8, text: "Is it customizable?", sender: DEMO\_USER, time: "09:07" },  
  {  
    id: 9,  
    text: "Absolutely. You can theme everything with Tailwind and CSS variables.",  
    sender: DEMO\_OTHER,  
    time: "09:08",  
  },  
  {  
    id: 10,  
    text: "Nice\! Is there a CLI for installing components?",  
    sender: DEMO\_USER,  
    time: "09:09",  
  },  
  {  
    id: 11,  
    text: "Yep, just run 'npx hextaui@latest add button' and you're set.",  
    sender: DEMO\_OTHER,  
    time: "09:10",  
  },  
  {  
    id: 12,  
    text: "Thanks for the info\! I'll try it out today.",  
    sender: DEMO\_USER,  
    time: "09:11",  
  },  
  {  
    id: 13,  
    text: "Let me know if you need help. The docs are great too\!",  
    sender: DEMO\_OTHER,  
    time: "09:12",  
  },  
\];

// Redesigned user actions block (for conversation \- header)  
function UserActionsMenu() {  
  return (  
    \<DropdownMenu\>  
      \<DropdownMenuTrigger asChild\>  
        \<Button  
          aria-label="User actions"  
          className="border-muted-foreground/30"  
          size="icon"  
          type="button"  
          variant="outline"  
        \>  
          \<MoreVertical  
            aria-hidden="true"  
            className="size-4"  
            focusable="false"  
          /\>  
        \</Button\>  
      \</DropdownMenuTrigger\>  
      \<DropdownMenuContent className="min-w-36 rounded-lg bg-popover p-1 shadow-xl"\>  
        \<div className="flex flex-col gap-1"\>  
          \<Button  
            className="w-full justify-start gap-2 rounded bg-transparent text-rose-600 hover:bg-accent"  
            size="sm"  
            type="button"  
            variant="ghost"  
          \>  
            \<UserMinus2  
              aria-hidden="true"  
              className="size-4"  
              focusable="false"  
            /\>  
            \<span className="font-medium text-xs"\>Block User\</span\>  
          \</Button\>  
          \<Button  
            className="w-full justify-start gap-2 rounded bg-transparent text-destructive hover:bg-accent"  
            size="sm"  
            type="button"  
            variant="ghost"  
          \>  
            \<Trash2 aria-hidden="true" className="size-4" focusable="false" /\>  
            \<span className="font-medium text-xs"\>Delete Conversation\</span\>  
          \</Button\>  
          \<Button  
            className="w-full justify-start gap-2 rounded bg-transparent text-yellow-600 hover:bg-accent"  
            size="sm"  
            type="button"  
            variant="ghost"  
          \>  
            \<Flag aria-hidden="true" className="size-4" focusable="false" /\>  
            \<span className="font-medium text-xs"\>Report User\</span\>  
          \</Button\>  
        \</div\>  
      \</DropdownMenuContent\>  
    \</DropdownMenu\>  
  );  
}

// Redesigned message actions block (for single message, on hover)  
function MessageActions({ isMe }: { isMe: boolean }) {  
  return (  
    \<DropdownMenu\>  
      \<DropdownMenuTrigger asChild\>  
        \<Button  
          aria-label="Message actions"  
          className="size-7 rounded bg-background hover:bg-accent"  
          size="icon"  
          type="button"  
          variant="ghost"  
        \>  
          \<MoreHorizontal  
            aria-hidden="true"  
            className="size-3.5"  
            focusable="false"  
          /\>  
        \</Button\>  
      \</DropdownMenuTrigger\>  
      \<DropdownMenuContent  
        align="center"  
        className="w-40 rounded-lg bg-popover p-1 shadow-xl"  
      \>  
        \<div className="flex flex-col gap-1"\>  
          \<Button  
            aria-label="Reply"  
            className="w-full justify-start gap-2 rounded px-2 py-1 text-xs"  
            size="sm"  
            type="button"  
            variant="ghost"  
          \>  
            \<Reply aria-hidden="true" className="size-3" focusable="false" /\>  
            \<span\>Reply\</span\>  
          \</Button\>  
          \<Button  
            aria-label="Copy"  
            className="w-full justify-start gap-2 rounded px-2 py-1 text-xs"  
            size="sm"  
            type="button"  
            variant="ghost"  
          \>  
            \<Copy aria-hidden="true" className="size-3" focusable="false" /\>  
            \<span\>Copy\</span\>  
          \</Button\>  
          {isMe ? (  
            \<Button  
              aria-label="Delete"  
              className="w-full justify-start gap-2 rounded px-2 py-1 text-destructive text-xs"  
              size="sm"  
              type="button"  
              variant="ghost"  
            \>  
              \<Trash2 aria-hidden="true" className="size-3" focusable="false" /\>  
              \<span\>Delete\</span\>  
            \</Button\>  
          ) : null}  
          \<Button  
            aria-label="Report"  
            className="w-full justify-start gap-2 rounded px-2 py-1 text-xs text-yellow-600"  
            size="sm"  
            type="button"  
            variant="ghost"  
          \>  
            \<Flag aria-hidden="true" className="size-3" focusable="false" /\>  
            \<span\>Report\</span\>  
          \</Button\>  
        \</div\>  
      \</DropdownMenuContent\>  
    \</DropdownMenu\>  
  );  
}

export default function MessageConversation({  
  className,  
}: {  
  className?: string;  
}) {  
  return (  
    \<Card  
      className={cn(  
        "mx-auto flex h-\[75vh\] min-h-0 max-w-2xl w-full grow flex-col overflow-hidden shadow-none",  
        className  
      )}  
    \>  
      {/\* Header \*/}  
      \<CardHeader className="sticky top-0 z-10 flex flex-row items-center justify-between gap-2 border-b bg-background px-4 py-2"\>  
        \<div className="flex items-center gap-3 pt-1"\>  
          \<div className="relative"\>  
            \<Avatar\>  
              \<AvatarImage alt={DEMO\_OTHER.name} src={DEMO\_OTHER.avatar} /\>  
              \<AvatarFallback\>{DEMO\_OTHER.name\[0\]}\</AvatarFallback\>  
            \</Avatar\>  
          \</div\>  
          \<div className="flex flex-col"\>  
            \<div className="font-semibold text-base"\>{DEMO\_OTHER.name}\</div\>  
            \<div className="flex items-center gap-1 text-muted-foreground text-xs"\>  
              \<StatusBadge status={DEMO\_OTHER.status} /\> {DEMO\_OTHER.status}  
            \</div\>  
          \</div\>  
        \</div\>  
        \<div className="flex items-center gap-2"\>  
          \<UserActionsMenu /\>  
        \</div\>  
      \</CardHeader\>

      {/\* Messages \*/}  
      \<CardContent className="min-h-0 flex-1 p-0"\>  
        \<ScrollArea  
          aria-label="Conversation transcript"  
          className="flex h-full max-h-full flex-col gap-6 bg-background p-4"  
          role="log"  
        \>  
          {DEMO\_MESSAGES.map((msg) \=\> {  
            const isMe \= msg.sender.id \=== DEMO\_USER.id;  
            return (  
              \<div  
                className={cn(  
                  "group my-4 flex gap-2",  
                  isMe ? "justify-end" : "justify-start"  
                )}  
                key={msg.id}  
              \>  
                \<div  
                  className={cn(  
                    "flex max-w-\[80%\] items-start gap-2",  
                    isMe ? "flex-row-reverse" : undefined  
                  )}  
                \>  
                  \<Avatar className="size-8"\>  
                    \<AvatarImage  
                      alt={msg.sender.name}  
                      src={msg.sender.avatar}  
                    /\>  
                    \<AvatarFallback\>{msg.sender.name\[0\]}\</AvatarFallback\>  
                  \</Avatar\>  
                  \<div\>  
                    \<div  
                      className={cn(  
                        "rounded-md px-3 py-2 text-sm",  
                        isMe  
                          ? "bg-primary text-primary-foreground"  
                          : "bg-accent text-foreground"  
                      )}  
                    \>  
                      {msg.text}  
                    \</div\>  
                    \<div className="mt-1 flex items-center gap-2"\>  
                      \<time  
                        aria-label={\`Sent at ${msg.time}\`}  
                        className="text-muted-foreground text-xs"  
                        dateTime={msg.time}  
                      \>  
                        {msg.time}  
                      \</time\>  
                      \<div className="opacity-0 transition-all group-hover:opacity-100"\>  
                        \<MessageActions isMe={isMe} /\>  
                      \</div\>  
                    \</div\>  
                  \</div\>  
                \</div\>  
              \</div\>  
            );  
          })}  
        \</ScrollArea\>  
      \</CardContent\>  
    \</Card\>  
  );  
}

# Content calendar

untuk conten card tetap keep yang sekarang  
untuk view content calendar bisa seperti ini  
"use client"

import { useState, useCallback, useMemo } from "react"  
import { Button } from "@/components/ui/button"  
import { Card } from "@/components/ui/card"  
import { Input } from "@/components/ui/input"  
import { Label } from "@/components/ui/label"  
import { Textarea } from "@/components/ui/textarea"  
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"  
import {  
  Dialog,  
  DialogContent,  
  DialogDescription,  
  DialogFooter,  
  DialogHeader,  
  DialogTitle,  
} from "@/components/ui/dialog"  
import { Badge } from "@/components/ui/badge"  
import { ChevronLeft, ChevronRight, Plus, Calendar, Clock, Grid3x3, List, Search, Filter, X } from "lucide-react"  
import { cn } from "@/lib/utils"  
import {  
  DropdownMenu,  
  DropdownMenuContent,  
  DropdownMenuCheckboxItem,  
  DropdownMenuLabel,  
  DropdownMenuSeparator,  
  DropdownMenuTrigger,  
} from "@/components/ui/dropdown-menu"

export interface Event {  
  id: string  
  title: string  
  description?: string  
  startTime: Date  
  endTime: Date  
  color: string  
  category?: string  
  attendees?: string\[\]  
  tags?: string\[\]  
}

export interface EventManagerProps {  
  events?: Event\[\]  
  onEventCreate?: (event: Omit\<Event, "id"\>) \=\> void  
  onEventUpdate?: (id: string, event: Partial\<Event\>) \=\> void  
  onEventDelete?: (id: string) \=\> void  
  categories?: string\[\]  
  colors?: { name: string; value: string; bg: string; text: string }\[\]  
  defaultView?: "month" | "week" | "day" | "list"  
  className?: string  
  availableTags?: string\[\]  
}

const defaultColors \= \[  
  { name: "Blue", value: "blue", bg: "bg-blue-500", text: "text-blue-700" },  
  { name: "Green", value: "green", bg: "bg-green-500", text: "text-green-700" },  
  { name: "Purple", value: "purple", bg: "bg-purple-500", text: "text-purple-700" },  
  { name: "Orange", value: "orange", bg: "bg-orange-500", text: "text-orange-700" },  
  { name: "Pink", value: "pink", bg: "bg-pink-500", text: "text-pink-700" },  
  { name: "Red", value: "red", bg: "bg-red-500", text: "text-red-700" },  
\]

export function EventManager({  
  events: initialEvents \= \[\],  
  onEventCreate,  
  onEventUpdate,  
  onEventDelete,  
  categories \= \["Meeting", "Task", "Reminder", "Personal"\],  
  colors \= defaultColors,  
  defaultView \= "month",  
  className,  
  availableTags \= \["Important", "Urgent", "Work", "Personal", "Team", "Client"\],  
}: EventManagerProps) {  
  const \[events, setEvents\] \= useState\<Event\[\]\>(initialEvents)  
  const \[currentDate, setCurrentDate\] \= useState(new Date())  
  const \[view, setView\] \= useState\<"month" | "week" | "day" | "list"\>(defaultView)  
  const \[selectedEvent, setSelectedEvent\] \= useState\<Event | null\>(null)  
  const \[isDialogOpen, setIsDialogOpen\] \= useState(false)  
  const \[isCreating, setIsCreating\] \= useState(false)  
  const \[draggedEvent, setDraggedEvent\] \= useState\<Event | null\>(null)  
  const \[newEvent, setNewEvent\] \= useState\<Partial\<Event\>\>({  
    title: "",  
    description: "",  
    color: colors\[0\].value,  
    category: categories\[0\],  
    tags: \[\],  
  })

  const \[searchQuery, setSearchQuery\] \= useState("")  
  const \[selectedColors, setSelectedColors\] \= useState\<string\[\]\>(\[\])  
  const \[selectedTags, setSelectedTags\] \= useState\<string\[\]\>(\[\])  
  const \[selectedCategories, setSelectedCategories\] \= useState\<string\[\]\>(\[\])

  const filteredEvents \= useMemo(() \=\> {  
    return events.filter((event) \=\> {  
      // Search filter  
      if (searchQuery) {  
        const query \= searchQuery.toLowerCase()  
        const matchesSearch \=  
          event.title.toLowerCase().includes(query) ||  
          event.description?.toLowerCase().includes(query) ||  
          event.category?.toLowerCase().includes(query) ||  
          event.tags?.some((tag) \=\> tag.toLowerCase().includes(query))

        if (\!matchesSearch) return false  
      }

      // Color filter  
      if (selectedColors.length \> 0 && \!selectedColors.includes(event.color)) {  
        return false  
      }

      // Tag filter  
      if (selectedTags.length \> 0\) {  
        const hasMatchingTag \= event.tags?.some((tag) \=\> selectedTags.includes(tag))  
        if (\!hasMatchingTag) return false  
      }

      // Category filter  
      if (selectedCategories.length \> 0 && event.category && \!selectedCategories.includes(event.category)) {  
        return false  
      }

      return true  
    })  
  }, \[events, searchQuery, selectedColors, selectedTags, selectedCategories\])

  const hasActiveFilters \= selectedColors.length \> 0 || selectedTags.length \> 0 || selectedCategories.length \> 0

  const clearFilters \= () \=\> {  
    setSelectedColors(\[\])  
    setSelectedTags(\[\])  
    setSelectedCategories(\[\])  
    setSearchQuery("")  
  }

  const handleCreateEvent \= useCallback(() \=\> {  
    if (\!newEvent.title || \!newEvent.startTime || \!newEvent.endTime) return

    const event: Event \= {  
      id: Math.random().toString(36).substr(2, 9),  
      title: newEvent.title,  
      description: newEvent.description,  
      startTime: newEvent.startTime,  
      endTime: newEvent.endTime,  
      color: newEvent.color || colors\[0\].value,  
      category: newEvent.category,  
      attendees: newEvent.attendees,  
      tags: newEvent.tags || \[\],  
    }

    setEvents((prev) \=\> \[...prev, event\])  
    onEventCreate?.(event)  
    setIsDialogOpen(false)  
    setIsCreating(false)  
    setNewEvent({  
      title: "",  
      description: "",  
      color: colors\[0\].value,  
      category: categories\[0\],  
      tags: \[\],  
    })  
  }, \[newEvent, colors, categories, onEventCreate\])

  const handleUpdateEvent \= useCallback(() \=\> {  
    if (\!selectedEvent) return

    setEvents((prev) \=\> prev.map((e) \=\> (e.id \=== selectedEvent.id ? selectedEvent : e)))  
    onEventUpdate?.(selectedEvent.id, selectedEvent)  
    setIsDialogOpen(false)  
    setSelectedEvent(null)  
  }, \[selectedEvent, onEventUpdate\])

  const handleDeleteEvent \= useCallback(  
    (id: string) \=\> {  
      setEvents((prev) \=\> prev.filter((e) \=\> e.id \!== id))  
      onEventDelete?.(id)  
      setIsDialogOpen(false)  
      setSelectedEvent(null)  
    },  
    \[onEventDelete\],  
  )

  const handleDragStart \= useCallback((event: Event) \=\> {  
    setDraggedEvent(event)  
  }, \[\])

  const handleDragEnd \= useCallback(() \=\> {  
    setDraggedEvent(null)  
  }, \[\])

  const handleDrop \= useCallback(  
    (date: Date, hour?: number) \=\> {  
      if (\!draggedEvent) return

      const duration \= draggedEvent.endTime.getTime() \- draggedEvent.startTime.getTime()  
      const newStartTime \= new Date(date)  
      if (hour \!== undefined) {  
        newStartTime.setHours(hour, 0, 0, 0\)  
      }  
      const newEndTime \= new Date(newStartTime.getTime() \+ duration)

      const updatedEvent \= {  
        ...draggedEvent,  
        startTime: newStartTime,  
        endTime: newEndTime,  
      }

      setEvents((prev) \=\> prev.map((e) \=\> (e.id \=== draggedEvent.id ? updatedEvent : e)))  
      onEventUpdate?.(draggedEvent.id, updatedEvent)  
      setDraggedEvent(null)  
    },  
    \[draggedEvent, onEventUpdate\],  
  )

  const navigateDate \= useCallback(  
    (direction: "prev" | "next") \=\> {  
      setCurrentDate((prev) \=\> {  
        const newDate \= new Date(prev)  
        if (view \=== "month") {  
          newDate.setMonth(prev.getMonth() \+ (direction \=== "next" ? 1 : \-1))  
        } else if (view \=== "week") {  
          newDate.setDate(prev.getDate() \+ (direction \=== "next" ? 7 : \-7))  
        } else if (view \=== "day") {  
          newDate.setDate(prev.getDate() \+ (direction \=== "next" ? 1 : \-1))  
        }  
        return newDate  
      })  
    },  
    \[view\],  
  )

  const getColorClasses \= useCallback(  
    (colorValue: string) \=\> {  
      const color \= colors.find((c) \=\> c.value \=== colorValue)  
      return color || colors\[0\]  
    },  
    \[colors\],  
  )

  const toggleTag \= (tag: string, isCreating: boolean) \=\> {  
    if (isCreating) {  
      setNewEvent((prev) \=\> ({  
        ...prev,  
        tags: prev.tags?.includes(tag) ? prev.tags.filter((t) \=\> t \!== tag) : \[...(prev.tags || \[\]), tag\],  
      }))  
    } else {  
      setSelectedEvent((prev) \=\>  
        prev  
          ? {  
              ...prev,  
              tags: prev.tags?.includes(tag) ? prev.tags.filter((t) \=\> t \!== tag) : \[...(prev.tags || \[\]), tag\],  
            }  
          : null,  
      )  
    }  
  }

  return (  
    \<div className={cn("flex flex-col gap-4", className)}\>  
      {/\* Header \*/}  
      \<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"\>  
        \<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"\>  
          \<h2 className="text-xl font-semibold sm:text-2xl"\>  
            {view \=== "month" &&  
              currentDate.toLocaleDateString("en-US", {  
                month: "long",  
                year: "numeric",  
              })}  
            {view \=== "week" &&  
              \`Week of ${currentDate.toLocaleDateString("en-US", {  
                month: "short",  
                day: "numeric",  
              })}\`}  
            {view \=== "day" &&  
              currentDate.toLocaleDateString("en-US", {  
                weekday: "long",  
                month: "long",  
                day: "numeric",  
                year: "numeric",  
              })}  
            {view \=== "list" && "All Events"}  
          \</h2\>  
          \<div className="flex items-center gap-2"\>  
            \<Button variant="outline" size="icon" onClick={() \=\> navigateDate("prev")} className="h-8 w-8"\>  
              \<ChevronLeft className="h-4 w-4" /\>  
            \</Button\>  
            \<Button variant="outline" size="sm" onClick={() \=\> setCurrentDate(new Date())}\>  
              Today  
            \</Button\>  
            \<Button variant="outline" size="icon" onClick={() \=\> navigateDate("next")} className="h-8 w-8"\>  
              \<ChevronRight className="h-4 w-4" /\>  
            \</Button\>  
          \</div\>  
        \</div\>

        \<div className="flex flex-col gap-2 sm:flex-row sm:items-center"\>  
          {/\* Mobile: Select dropdown \*/}  
          \<div className="sm:hidden"\>  
            \<Select value={view} onValueChange={(value: any) \=\> setView(value)}\>  
              \<SelectTrigger className="w-full"\>  
                \<SelectValue /\>  
              \</SelectTrigger\>  
              \<SelectContent\>  
                \<SelectItem value="month"\>  
                  \<div className="flex items-center gap-2"\>  
                    \<Calendar className="h-4 w-4" /\>  
                    Month View  
                  \</div\>  
                \</SelectItem\>  
                \<SelectItem value="week"\>  
                  \<div className="flex items-center gap-2"\>  
                    \<Grid3x3 className="h-4 w-4" /\>  
                    Week View  
                  \</div\>  
                \</SelectItem\>  
                \<SelectItem value="day"\>  
                  \<div className="flex items-center gap-2"\>  
                    \<Clock className="h-4 w-4" /\>  
                    Day View  
                  \</div\>  
                \</SelectItem\>  
                \<SelectItem value="list"\>  
                  \<div className="flex items-center gap-2"\>  
                    \<List className="h-4 w-4" /\>  
                    List View  
                  \</div\>  
                \</SelectItem\>  
              \</SelectContent\>  
            \</Select\>  
          \</div\>

          {/\* Desktop: Button group \*/}  
          \<div className="hidden sm:flex items-center gap-1 rounded-lg border bg-background p-1"\>  
            \<Button  
              variant={view \=== "month" ? "secondary" : "ghost"}  
              size="sm"  
              onClick={() \=\> setView("month")}  
              className="h-8"  
            \>  
              \<Calendar className="h-4 w-4" /\>  
              \<span className="ml-1"\>Month\</span\>  
            \</Button\>  
            \<Button  
              variant={view \=== "week" ? "secondary" : "ghost"}  
              size="sm"  
              onClick={() \=\> setView("week")}  
              className="h-8"  
            \>  
              \<Grid3x3 className="h-4 w-4" /\>  
              \<span className="ml-1"\>Week\</span\>  
            \</Button\>  
            \<Button  
              variant={view \=== "day" ? "secondary" : "ghost"}  
              size="sm"  
              onClick={() \=\> setView("day")}  
              className="h-8"  
            \>  
              \<Clock className="h-4 w-4" /\>  
              \<span className="ml-1"\>Day\</span\>  
            \</Button\>  
            \<Button  
              variant={view \=== "list" ? "secondary" : "ghost"}  
              size="sm"  
              onClick={() \=\> setView("list")}  
              className="h-8"  
            \>  
              \<List className="h-4 w-4" /\>  
              \<span className="ml-1"\>List\</span\>  
            \</Button\>  
          \</div\>

          \<Button  
            onClick={() \=\> {  
              setIsCreating(true)  
              setIsDialogOpen(true)  
            }}  
            className="w-full sm:w-auto"  
          \>  
            \<Plus className="mr-2 h-4 w-4" /\>  
            New Event  
          \</Button\>  
        \</div\>  
      \</div\>

      \<div className="flex flex-col gap-2"\>  
        \<div className="relative flex-1"\>  
          \<Search className="absolute left-3 top-1/2 h-4 w-4 \-translate-y-1/2 text-muted-foreground" /\>  
          \<Input  
            placeholder="Search events..."  
            value={searchQuery}  
            onChange={(e) \=\> setSearchQuery(e.target.value)}  
            className="pl-9"  
          /\>  
          {searchQuery && (  
            \<Button  
              variant="ghost"  
              size="icon"  
              className="absolute right-1 top-1/2 h-7 w-7 \-translate-y-1/2"  
              onClick={() \=\> setSearchQuery("")}  
            \>  
              \<X className="h-4 w-4" /\>  
            \</Button\>  
          )}  
        \</div\>

        {/\* Mobile: Horizontal scroll with full-length buttons \*/}  
        \<div className="sm:hidden \-mx-4 px-4"\>  
          \<div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"\>  
            {/\* Color Filter \*/}  
            \<DropdownMenu\>  
              \<DropdownMenuTrigger asChild\>  
                \<Button variant="outline" size="sm" className="gap-2 whitespace-nowrap flex-shrink-0 bg-transparent"\>  
                  \<Filter className="h-4 w-4" /\>  
                  Colors  
                  {selectedColors.length \> 0 && (  
                    \<Badge variant="secondary" className="ml-1 h-5 px-1.5"\>  
                      {selectedColors.length}  
                    \</Badge\>  
                  )}  
                \</Button\>  
              \</DropdownMenuTrigger\>  
              \<DropdownMenuContent align="start" className="w-48"\>  
                \<DropdownMenuLabel\>Filter by Color\</DropdownMenuLabel\>  
                \<DropdownMenuSeparator /\>  
                {colors.map((color) \=\> (  
                  \<DropdownMenuCheckboxItem  
                    key={color.value}  
                    checked={selectedColors.includes(color.value)}  
                    onCheckedChange={(checked) \=\> {  
                      setSelectedColors((prev) \=\>  
                        checked ? \[...prev, color.value\] : prev.filter((c) \=\> c \!== color.value),  
                      )  
                    }}  
                  \>  
                    \<div className="flex items-center gap-2"\>  
                      \<div className={cn("h-3 w-3 rounded", color.bg)} /\>  
                      {color.name}  
                    \</div\>  
                  \</DropdownMenuCheckboxItem\>  
                ))}  
              \</DropdownMenuContent\>  
            \</DropdownMenu\>

            {/\* Tag Filter \*/}  
            \<DropdownMenu\>  
              \<DropdownMenuTrigger asChild\>  
                \<Button variant="outline" size="sm" className="gap-2 whitespace-nowrap flex-shrink-0 bg-transparent"\>  
                  \<Filter className="h-4 w-4" /\>  
                  Tags  
                  {selectedTags.length \> 0 && (  
                    \<Badge variant="secondary" className="ml-1 h-5 px-1.5"\>  
                      {selectedTags.length}  
                    \</Badge\>  
                  )}  
                \</Button\>  
              \</DropdownMenuTrigger\>  
              \<DropdownMenuContent align="start" className="w-48"\>  
                \<DropdownMenuLabel\>Filter by Tag\</DropdownMenuLabel\>  
                \<DropdownMenuSeparator /\>  
                {availableTags.map((tag) \=\> (  
                  \<DropdownMenuCheckboxItem  
                    key={tag}  
                    checked={selectedTags.includes(tag)}  
                    onCheckedChange={(checked) \=\> {  
                      setSelectedTags((prev) \=\> (checked ? \[...prev, tag\] : prev.filter((t) \=\> t \!== tag)))  
                    }}  
                  \>  
                    {tag}  
                  \</DropdownMenuCheckboxItem\>  
                ))}  
              \</DropdownMenuContent\>  
            \</DropdownMenu\>

            {/\* Category Filter \*/}  
            \<DropdownMenu\>  
              \<DropdownMenuTrigger asChild\>  
                \<Button variant="outline" size="sm" className="gap-2 whitespace-nowrap flex-shrink-0 bg-transparent"\>  
                  \<Filter className="h-4 w-4" /\>  
                  Categories  
                  {selectedCategories.length \> 0 && (  
                    \<Badge variant="secondary" className="ml-1 h-5 px-1.5"\>  
                      {selectedCategories.length}  
                    \</Badge\>  
                  )}  
                \</Button\>  
              \</DropdownMenuTrigger\>  
              \<DropdownMenuContent align="start" className="w-48"\>  
                \<DropdownMenuLabel\>Filter by Category\</DropdownMenuLabel\>  
                \<DropdownMenuSeparator /\>  
                {categories.map((category) \=\> (  
                  \<DropdownMenuCheckboxItem  
                    key={category}  
                    checked={selectedCategories.includes(category)}  
                    onCheckedChange={(checked) \=\> {  
                      setSelectedCategories((prev) \=\>  
                        checked ? \[...prev, category\] : prev.filter((c) \=\> c \!== category),  
                      )  
                    }}  
                  \>  
                    {category}  
                  \</DropdownMenuCheckboxItem\>  
                ))}  
              \</DropdownMenuContent\>  
            \</DropdownMenu\>

            {hasActiveFilters && (  
              \<Button  
                variant="ghost"  
                size="sm"  
                onClick={clearFilters}  
                className="gap-2 whitespace-nowrap flex-shrink-0"  
              \>  
                \<X className="h-4 w-4" /\>  
                Clear Filters  
              \</Button\>  
            )}  
          \</div\>  
        \</div\>

        {/\* Desktop: Original layout \*/}  
        \<div className="hidden sm:flex items-center gap-2"\>  
          {/\* Color Filter \*/}  
          \<DropdownMenu\>  
            \<DropdownMenuTrigger asChild\>  
              \<Button variant="outline" size="sm" className="gap-2 bg-transparent"\>  
                \<Filter className="h-4 w-4" /\>  
                Colors  
                {selectedColors.length \> 0 && (  
                  \<Badge variant="secondary" className="ml-1 h-5 px-1"\>  
                    {selectedColors.length}  
                  \</Badge\>  
                )}  
              \</Button\>  
            \</DropdownMenuTrigger\>  
            \<DropdownMenuContent align="end" className="w-48"\>  
              \<DropdownMenuLabel\>Filter by Color\</DropdownMenuLabel\>  
              \<DropdownMenuSeparator /\>  
              {colors.map((color) \=\> (  
                \<DropdownMenuCheckboxItem  
                  key={color.value}  
                  checked={selectedColors.includes(color.value)}  
                  onCheckedChange={(checked) \=\> {  
                    setSelectedColors((prev) \=\>  
                      checked ? \[...prev, color.value\] : prev.filter((c) \=\> c \!== color.value),  
                    )  
                  }}  
                \>  
                  \<div className="flex items-center gap-2"\>  
                    \<div className={cn("h-3 w-3 rounded", color.bg)} /\>  
                    {color.name}  
                  \</div\>  
                \</DropdownMenuCheckboxItem\>  
              ))}  
            \</DropdownMenuContent\>  
          \</DropdownMenu\>

          {/\* Tag Filter \*/}  
          \<DropdownMenu\>  
            \<DropdownMenuTrigger asChild\>  
              \<Button variant="outline" size="sm" className="gap-2 bg-transparent"\>  
                \<Filter className="h-4 w-4" /\>  
                Tags  
                {selectedTags.length \> 0 && (  
                  \<Badge variant="secondary" className="ml-1 h-5 px-1"\>  
                    {selectedTags.length}  
                  \</Badge\>  
                )}  
              \</Button\>  
            \</DropdownMenuTrigger\>  
            \<DropdownMenuContent align="end" className="w-48"\>  
              \<DropdownMenuLabel\>Filter by Tag\</DropdownMenuLabel\>  
              \<DropdownMenuSeparator /\>  
              {availableTags.map((tag) \=\> (  
                \<DropdownMenuCheckboxItem  
                  key={tag}  
                  checked={selectedTags.includes(tag)}  
                  onCheckedChange={(checked) \=\> {  
                    setSelectedTags((prev) \=\> (checked ? \[...prev, tag\] : prev.filter((t) \=\> t \!== tag)))  
                  }}  
                \>  
                  {tag}  
                \</DropdownMenuCheckboxItem\>  
              ))}  
            \</DropdownMenuContent\>  
          \</DropdownMenu\>

          {/\* Category Filter \*/}  
          \<DropdownMenu\>  
            \<DropdownMenuTrigger asChild\>  
              \<Button variant="outline" size="sm" className="gap-2 bg-transparent"\>  
                \<Filter className="h-4 w-4" /\>  
                Categories  
                {selectedCategories.length \> 0 && (  
                  \<Badge variant="secondary" className="ml-1 h-5 px-1"\>  
                    {selectedCategories.length}  
                  \</Badge\>  
                )}  
              \</Button\>  
            \</DropdownMenuTrigger\>  
            \<DropdownMenuContent align="end" className="w-48"\>  
              \<DropdownMenuLabel\>Filter by Category\</DropdownMenuLabel\>  
              \<DropdownMenuSeparator /\>  
              {categories.map((category) \=\> (  
                \<DropdownMenuCheckboxItem  
                  key={category}  
                  checked={selectedCategories.includes(category)}  
                  onCheckedChange={(checked) \=\> {  
                    setSelectedCategories((prev) \=\>  
                      checked ? \[...prev, category\] : prev.filter((c) \=\> c \!== category),  
                    )  
                  }}  
                \>  
                  {category}  
                \</DropdownMenuCheckboxItem\>  
              ))}  
            \</DropdownMenuContent\>  
          \</DropdownMenu\>

          {hasActiveFilters && (  
            \<Button variant="ghost" size="sm" onClick={clearFilters} className="gap-2"\>  
              \<X className="h-4 w-4" /\>  
              Clear  
            \</Button\>  
          )}  
        \</div\>  
      \</div\>

      {hasActiveFilters && (  
        \<div className="flex flex-wrap items-center gap-2"\>  
          \<span className="text-sm text-muted-foreground"\>Active filters:\</span\>  
          {selectedColors.map((colorValue) \=\> {  
            const color \= getColorClasses(colorValue)  
            return (  
              \<Badge key={colorValue} variant="secondary" className="gap-1"\>  
                \<div className={cn("h-2 w-2 rounded-full", color.bg)} /\>  
                {color.name}  
                \<button  
                  onClick={() \=\> setSelectedColors((prev) \=\> prev.filter((c) \=\> c \!== colorValue))}  
                  className="ml-1 hover:text-foreground"  
                \>  
                  \<X className="h-3 w-3" /\>  
                \</button\>  
              \</Badge\>  
            )  
          })}  
          {selectedTags.map((tag) \=\> (  
            \<Badge key={tag} variant="secondary" className="gap-1"\>  
              {tag}  
              \<button  
                onClick={() \=\> setSelectedTags((prev) \=\> prev.filter((t) \=\> t \!== tag))}  
                className="ml-1 hover:text-foreground"  
              \>  
                \<X className="h-3 w-3" /\>  
              \</button\>  
            \</Badge\>  
          ))}  
          {selectedCategories.map((category) \=\> (  
            \<Badge key={category} variant="secondary" className="gap-1"\>  
              {category}  
              \<button  
                onClick={() \=\> setSelectedCategories((prev) \=\> prev.filter((c) \=\> c \!== category))}  
                className="ml-1 hover:text-foreground"  
              \>  
                \<X className="h-3 w-3" /\>  
              \</button\>  
            \</Badge\>  
          ))}  
        \</div\>  
      )}

      {/\* Calendar Views \- Pass filteredEvents instead of events \*/}  
      {view \=== "month" && (  
        \<MonthView  
          currentDate={currentDate}  
          events={filteredEvents}  
          onEventClick={(event) \=\> {  
            setSelectedEvent(event)  
            setIsDialogOpen(true)  
          }}  
          onDragStart={handleDragStart}  
          onDragEnd={handleDragEnd}  
          onDrop={handleDrop}  
          getColorClasses={getColorClasses}  
        /\>  
      )}

      {view \=== "week" && (  
        \<WeekView  
          currentDate={currentDate}  
          events={filteredEvents}  
          onEventClick={(event) \=\> {  
            setSelectedEvent(event)  
            setIsDialogOpen(true)  
          }}  
          onDragStart={handleDragStart}  
          onDragEnd={handleDragEnd}  
          onDrop={handleDrop}  
          getColorClasses={getColorClasses}  
        /\>  
      )}

      {view \=== "day" && (  
        \<DayView  
          currentDate={currentDate}  
          events={filteredEvents}  
          onEventClick={(event) \=\> {  
            setSelectedEvent(event)  
            setIsDialogOpen(true)  
          }}  
          onDragStart={handleDragStart}  
          onDragEnd={handleDragEnd}  
          onDrop={handleDrop}  
          getColorClasses={getColorClasses}  
        /\>  
      )}

      {view \=== "list" && (  
        \<ListView  
          events={filteredEvents}  
          onEventClick={(event) \=\> {  
            setSelectedEvent(event)  
            setIsDialogOpen(true)  
          }}  
          getColorClasses={getColorClasses}  
        /\>  
      )}

      {/\* Event Dialog \*/}  
      \<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}\>  
        \<DialogContent className="max-w-md max-h-\[90vh\] overflow-y-auto"\>  
          \<DialogHeader\>  
            \<DialogTitle\>{isCreating ? "Create Event" : "Event Details"}\</DialogTitle\>  
            \<DialogDescription\>  
              {isCreating ? "Add a new event to your calendar" : "View and edit event details"}  
            \</DialogDescription\>  
          \</DialogHeader\>

          \<div className="space-y-4"\>  
            \<div className="space-y-2"\>  
              \<Label htmlFor="title"\>Title\</Label\>  
              \<Input  
                id="title"  
                value={isCreating ? newEvent.title : selectedEvent?.title}  
                onChange={(e) \=\>  
                  isCreating  
                    ? setNewEvent((prev) \=\> ({ ...prev, title: e.target.value }))  
                    : setSelectedEvent((prev) \=\> (prev ? { ...prev, title: e.target.value } : null))  
                }  
                placeholder="Event title"  
              /\>  
            \</div\>

            \<div className="space-y-2"\>  
              \<Label htmlFor="description"\>Description\</Label\>  
              \<Textarea  
                id="description"  
                value={isCreating ? newEvent.description : selectedEvent?.description}  
                onChange={(e) \=\>  
                  isCreating  
                    ? setNewEvent((prev) \=\> ({  
                        ...prev,  
                        description: e.target.value,  
                      }))  
                    : setSelectedEvent((prev) \=\> (prev ? { ...prev, description: e.target.value } : null))  
                }  
                placeholder="Event description"  
                rows={3}  
              /\>  
            \</div\>

            \<div className="grid grid-cols-2 gap-4"\>  
              \<div className="space-y-2"\>  
                \<Label htmlFor="startTime"\>Start Time\</Label\>  
                \<Input  
                  id="startTime"  
                  type="datetime-local"  
                  value={  
                    isCreating  
                      ? newEvent.startTime  
                        ? new Date(newEvent.startTime.getTime() \- newEvent.startTime.getTimezoneOffset() \* 60000\)  
                            .toISOString()  
                            .slice(0, 16\)  
                        : ""  
                      : selectedEvent  
                        ? new Date(  
                            selectedEvent.startTime.getTime() \- selectedEvent.startTime.getTimezoneOffset() \* 60000,  
                          )  
                            .toISOString()  
                            .slice(0, 16\)  
                        : ""  
                  }  
                  onChange={(e) \=\> {  
                    const date \= new Date(e.target.value)  
                    isCreating  
                      ? setNewEvent((prev) \=\> ({ ...prev, startTime: date }))  
                      : setSelectedEvent((prev) \=\> (prev ? { ...prev, startTime: date } : null))  
                  }}  
                /\>  
              \</div\>

              \<div className="space-y-2"\>  
                \<Label htmlFor="endTime"\>End Time\</Label\>  
                \<Input  
                  id="endTime"  
                  type="datetime-local"  
                  value={  
                    isCreating  
                      ? newEvent.endTime  
                        ? new Date(newEvent.endTime.getTime() \- newEvent.endTime.getTimezoneOffset() \* 60000\)  
                            .toISOString()  
                            .slice(0, 16\)  
                        : ""  
                      : selectedEvent  
                        ? new Date(selectedEvent.endTime.getTime() \- selectedEvent.endTime.getTimezoneOffset() \* 60000\)  
                            .toISOString()  
                            .slice(0, 16\)  
                        : ""  
                  }  
                  onChange={(e) \=\> {  
                    const date \= new Date(e.target.value)  
                    isCreating  
                      ? setNewEvent((prev) \=\> ({ ...prev, endTime: date }))  
                      : setSelectedEvent((prev) \=\> (prev ? { ...prev, endTime: date } : null))  
                  }}  
                /\>  
              \</div\>  
            \</div\>

            \<div className="grid grid-cols-2 gap-4"\>  
              \<div className="space-y-2"\>  
                \<Label htmlFor="category"\>Category\</Label\>  
                \<Select  
                  value={isCreating ? newEvent.category : selectedEvent?.category}  
                  onValueChange={(value) \=\>  
                    isCreating  
                      ? setNewEvent((prev) \=\> ({ ...prev, category: value }))  
                      : setSelectedEvent((prev) \=\> (prev ? { ...prev, category: value } : null))  
                  }  
                \>  
                  \<SelectTrigger id="category"\>  
                    \<SelectValue placeholder="Select category" /\>  
                  \</SelectTrigger\>  
                  \<SelectContent\>  
                    {categories.map((cat) \=\> (  
                      \<SelectItem key={cat} value={cat}\>  
                        {cat}  
                      \</SelectItem\>  
                    ))}  
                  \</SelectContent\>  
                \</Select\>  
              \</div\>

              \<div className="space-y-2"\>  
                \<Label htmlFor="color"\>Color\</Label\>  
                \<Select  
                  value={isCreating ? newEvent.color : selectedEvent?.color}  
                  onValueChange={(value) \=\>  
                    isCreating  
                      ? setNewEvent((prev) \=\> ({ ...prev, color: value }))  
                      : setSelectedEvent((prev) \=\> (prev ? { ...prev, color: value } : null))  
                  }  
                \>  
                  \<SelectTrigger id="color"\>  
                    \<SelectValue placeholder="Select color" /\>  
                  \</SelectTrigger\>  
                  \<SelectContent\>  
                    {colors.map((color) \=\> (  
                      \<SelectItem key={color.value} value={color.value}\>  
                        \<div className="flex items-center gap-2"\>  
                          \<div className={cn("h-4 w-4 rounded", color.bg)} /\>  
                          {color.name}  
                        \</div\>  
                      \</SelectItem\>  
                    ))}  
                  \</SelectContent\>  
                \</Select\>  
              \</div\>  
            \</div\>

            \<div className="space-y-2"\>  
              \<Label\>Tags\</Label\>  
              \<div className="flex flex-wrap gap-2"\>  
                {availableTags.map((tag) \=\> {  
                  const isSelected \= isCreating ? newEvent.tags?.includes(tag) : selectedEvent?.tags?.includes(tag)  
                  return (  
                    \<Badge  
                      key={tag}  
                      variant={isSelected ? "default" : "outline"}  
                      className="cursor-pointer transition-all hover:scale-105"  
                      onClick={() \=\> toggleTag(tag, isCreating)}  
                    \>  
                      {tag}  
                    \</Badge\>  
                  )  
                })}  
              \</div\>  
            \</div\>  
          \</div\>

          \<DialogFooter\>  
            {\!isCreating && (  
              \<Button variant="destructive" onClick={() \=\> selectedEvent && handleDeleteEvent(selectedEvent.id)}\>  
                Delete  
              \</Button\>  
            )}  
            \<Button  
              variant="outline"  
              onClick={() \=\> {  
                setIsDialogOpen(false)  
                setIsCreating(false)  
                setSelectedEvent(null)  
              }}  
            \>  
              Cancel  
            \</Button\>  
            \<Button onClick={isCreating ? handleCreateEvent : handleUpdateEvent}\>  
              {isCreating ? "Create" : "Save"}  
            \</Button\>  
          \</DialogFooter\>  
        \</DialogContent\>  
      \</Dialog\>  
    \</div\>  
  )  
}

// EventCard component with hover effect  
function EventCard({  
  event,  
  onEventClick,  
  onDragStart,  
  onDragEnd,  
  getColorClasses,  
  variant \= "default",  
}: {  
  event: Event  
  onEventClick: (event: Event) \=\> void  
  onDragStart: (event: Event) \=\> void  
  onDragEnd: () \=\> void  
  getColorClasses: (color: string) \=\> { bg: string; text: string }  
  variant?: "default" | "compact" | "detailed"  
}) {  
  const \[isHovered, setIsHovered\] \= useState(false)  
  const colorClasses \= getColorClasses(event.color)

  const formatTime \= (date: Date) \=\> {  
    return date.toLocaleTimeString("en-US", {  
      hour: "2-digit",  
      minute: "2-digit",  
    })  
  }

  const getDuration \= () \=\> {  
    const diff \= event.endTime.getTime() \- event.startTime.getTime()  
    const hours \= Math.floor(diff / (1000 \* 60 \* 60))  
    const minutes \= Math.floor((diff % (1000 \* 60 \* 60)) / (1000 \* 60))  
    if (hours \> 0\) {  
      return \`${hours}h ${minutes}m\`  
    }  
    return \`${minutes}m\`  
  }

  if (variant \=== "compact") {  
    return (  
      \<div  
        draggable  
        onDragStart={() \=\> onDragStart(event)}  
        onDragEnd={onDragEnd}  
        onClick={() \=\> onEventClick(event)}  
        onMouseEnter={() \=\> setIsHovered(true)}  
        onMouseLeave={() \=\> setIsHovered(false)}  
        className="relative cursor-pointer"  
      \>  
        \<div  
          className={cn(  
            "rounded px-1.5 py-0.5 text-xs font-medium transition-all duration-300",  
            colorClasses.bg,  
            "text-white truncate animate-in fade-in slide-in-from-top-1",  
            isHovered && "scale-105 shadow-lg z-10",  
          )}  
        \>  
          {event.title}  
        \</div\>  
        {isHovered && (  
          \<div className="absolute left-0 top-full z-50 mt-1 w-64 animate-in fade-in slide-in-from-top-2 duration-200"\>  
            \<Card className="border-2 p-3 shadow-xl"\>  
              \<div className="space-y-2"\>  
                \<div className="flex items-start justify-between gap-2"\>  
                  \<h4 className="font-semibold text-sm leading-tight"\>{event.title}\</h4\>  
                  \<div className={cn("h-3 w-3 rounded-full flex-shrink-0", colorClasses.bg)} /\>  
                \</div\>  
                {event.description && \<p className="text-xs text-muted-foreground line-clamp-2"\>{event.description}\</p\>}  
                \<div className="flex items-center gap-1 text-xs text-muted-foreground"\>  
                  \<Clock className="h-3 w-3" /\>  
                  \<span\>  
                    {formatTime(event.startTime)} \- {formatTime(event.endTime)}  
                  \</span\>  
                  \<span className="text-\[10px\]"\>({getDuration()})\</span\>  
                \</div\>  
                \<div className="flex flex-wrap gap-1"\>  
                  {event.category && (  
                    \<Badge variant="secondary" className="text-\[10px\] h-5"\>  
                      {event.category}  
                    \</Badge\>  
                  )}  
                  {event.tags?.map((tag) \=\> (  
                    \<Badge key={tag} variant="outline" className="text-\[10px\] h-5"\>  
                      {tag}  
                    \</Badge\>  
                  ))}  
                \</div\>  
              \</div\>  
            \</Card\>  
          \</div\>  
        )}  
      \</div\>  
    )  
  }

  if (variant \=== "detailed") {  
    return (  
      \<div  
        draggable  
        onDragStart={() \=\> onDragStart(event)}  
        onDragEnd={onDragEnd}  
        onClick={() \=\> onEventClick(event)}  
        onMouseEnter={() \=\> setIsHovered(true)}  
        onMouseLeave={() \=\> setIsHovered(false)}  
        className={cn(  
          "cursor-pointer rounded-lg p-3 transition-all duration-300",  
          colorClasses.bg,  
          "text-white animate-in fade-in slide-in-from-left-2",  
          isHovered && "scale-\[1.03\] shadow-2xl ring-2 ring-white/50",  
        )}  
      \>  
        \<div className="font-semibold"\>{event.title}\</div\>  
        {event.description && \<div className="mt-1 text-sm opacity-90 line-clamp-2"\>{event.description}\</div\>}  
        \<div className="mt-2 flex items-center gap-2 text-xs opacity-80"\>  
          \<Clock className="h-3 w-3" /\>  
          {formatTime(event.startTime)} \- {formatTime(event.endTime)}  
        \</div\>  
        {isHovered && (  
          \<div className="mt-2 flex flex-wrap gap-1 animate-in fade-in slide-in-from-bottom-1 duration-200"\>  
            {event.category && (  
              \<Badge variant="secondary" className="text-xs"\>  
                {event.category}  
              \</Badge\>  
            )}  
            {event.tags?.map((tag) \=\> (  
              \<Badge key={tag} variant="outline" className="text-xs"\>  
                {tag}  
              \</Badge\>  
            ))}  
          \</div\>  
        )}  
      \</div\>  
    )  
  }

  return (  
    \<div  
      draggable  
      onDragStart={() \=\> onDragStart(event)}  
      onDragEnd={onDragEnd}  
      onClick={() \=\> onEventClick(event)}  
      onMouseEnter={() \=\> setIsHovered(true)}  
      onMouseLeave={() \=\> setIsHovered(false)}  
      className="relative"  
    \>  
      \<div  
        className={cn(  
          "cursor-pointer rounded px-2 py-1 text-xs font-medium transition-all duration-300",  
          colorClasses.bg,  
          "text-white animate-in fade-in slide-in-from-left-1",  
          isHovered && "scale-105 shadow-lg z-10",  
        )}  
      \>  
        \<div className="truncate"\>{event.title}\</div\>  
      \</div\>  
      {isHovered && (  
        \<div className="absolute left-0 top-full z-50 mt-1 w-72 animate-in fade-in slide-in-from-top-2 duration-200"\>  
          \<Card className="border-2 p-4 shadow-xl"\>  
            \<div className="space-y-3"\>  
              \<div className="flex items-start justify-between gap-2"\>  
                \<h4 className="font-semibold leading-tight"\>{event.title}\</h4\>  
                \<div className={cn("h-4 w-4 rounded-full flex-shrink-0", colorClasses.bg)} /\>  
              \</div\>  
              {event.description && \<p className="text-sm text-muted-foreground"\>{event.description}\</p\>}  
              \<div className="space-y-1.5"\>  
                \<div className="flex items-center gap-2 text-xs text-muted-foreground"\>  
                  \<Clock className="h-3.5 w-3.5" /\>  
                  \<span\>  
                    {formatTime(event.startTime)} \- {formatTime(event.endTime)}  
                  \</span\>  
                  \<span className="text-\[10px\]"\>({getDuration()})\</span\>  
                \</div\>  
                \<div className="flex flex-wrap gap-1"\>  
                  {event.category && (  
                    \<Badge variant="secondary" className="text-xs"\>  
                      {event.category}  
                    \</Badge\>  
                  )}  
                  {event.tags?.map((tag) \=\> (  
                    \<Badge key={tag} variant="outline" className="text-xs"\>  
                      {tag}  
                    \</Badge\>  
                  ))}  
                \</div\>  
              \</div\>  
            \</div\>  
          \</Card\>  
        \</div\>  
      )}  
    \</div\>  
  )  
}

// Month View Component  
function MonthView({  
  currentDate,  
  events,  
  onEventClick,  
  onDragStart,  
  onDragEnd,  
  onDrop,  
  getColorClasses,  
}: {  
  currentDate: Date  
  events: Event\[\]  
  onEventClick: (event: Event) \=\> void  
  onDragStart: (event: Event) \=\> void  
  onDragEnd: () \=\> void  
  onDrop: (date: Date) \=\> void  
  getColorClasses: (color: string) \=\> { bg: string; text: string }  
}) {  
  const firstDayOfMonth \= new Date(currentDate.getFullYear(), currentDate.getMonth(), 1\)  
  const lastDayOfMonth \= new Date(currentDate.getFullYear(), currentDate.getMonth() \+ 1, 0\)  
  const startDate \= new Date(firstDayOfMonth)  
  startDate.setDate(startDate.getDate() \- startDate.getDay())

  const days \= \[\]  
  const currentDay \= new Date(startDate)

  for (let i \= 0; i \< 42; i++) {  
    days.push(new Date(currentDay))  
    currentDay.setDate(currentDay.getDate() \+ 1\)  
  }

  const getEventsForDay \= (date: Date) \=\> {  
    return events.filter((event) \=\> {  
      const eventDate \= new Date(event.startTime)  
      return (  
        eventDate.getDate() \=== date.getDate() &&  
        eventDate.getMonth() \=== date.getMonth() &&  
        eventDate.getFullYear() \=== date.getFullYear()  
      )  
    })  
  }

  return (  
    \<Card className="overflow-hidden"\>  
      \<div className="grid grid-cols-7 border-b"\>  
        {\["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"\].map((day) \=\> (  
          \<div key={day} className="border-r p-2 text-center text-xs font-medium last:border-r-0 sm:text-sm"\>  
            \<span className="hidden sm:inline"\>{day}\</span\>  
            \<span className="sm:hidden"\>{day.charAt(0)}\</span\>  
          \</div\>  
        ))}  
      \</div\>  
      \<div className="grid grid-cols-7"\>  
        {days.map((day, index) \=\> {  
          const dayEvents \= getEventsForDay(day)  
          const isCurrentMonth \= day.getMonth() \=== currentDate.getMonth()  
          const isToday \= day.toDateString() \=== new Date().toDateString()

          return (  
            \<div  
              key={index}  
              className={cn(  
                "min-h-20 border-b border-r p-1 transition-colors last:border-r-0 sm:min-h-24 sm:p-2",  
                \!isCurrentMonth && "bg-muted/30",  
                "hover:bg-accent/50",  
              )}  
              onDragOver={(e) \=\> e.preventDefault()}  
              onDrop={() \=\> onDrop(day)}  
            \>  
              \<div  
                className={cn(  
                  "mb-1 flex h-5 w-5 items-center justify-center rounded-full text-xs sm:h-6 sm:w-6 sm:text-sm",  
                  isToday && "bg-primary text-primary-foreground font-semibold",  
                )}  
              \>  
                {day.getDate()}  
              \</div\>  
              \<div className="space-y-1"\>  
                {dayEvents.slice(0, 3).map((event) \=\> (  
                  \<EventCard  
                    key={event.id}  
                    event={event}  
                    onEventClick={onEventClick}  
                    onDragStart={onDragStart}  
                    onDragEnd={onDragEnd}  
                    getColorClasses={getColorClasses}  
                    variant="compact"  
                  /\>  
                ))}  
                {dayEvents.length \> 3 && (  
                  \<div className="text-\[10px\] text-muted-foreground sm:text-xs"\>+{dayEvents.length \- 3} more\</div\>  
                )}  
              \</div\>  
            \</div\>  
          )  
        })}  
      \</div\>  
    \</Card\>  
  )  
}

// Week View Component  
function WeekView({  
  currentDate,  
  events,  
  onEventClick,  
  onDragStart,  
  onDragEnd,  
  onDrop,  
  getColorClasses,  
}: {  
  currentDate: Date  
  events: Event\[\]  
  onEventClick: (event: Event) \=\> void  
  onDragStart: (event: Event) \=\> void  
  onDragEnd: () \=\> void  
  onDrop: (date: Date, hour: number) \=\> void  
  getColorClasses: (color: string) \=\> { bg: string; text: string }  
}) {  
  const startOfWeek \= new Date(currentDate)  
  startOfWeek.setDate(currentDate.getDay())

  const weekDays \= Array.from({ length: 7 }, (\_, i) \=\> {  
    const day \= new Date(startOfWeek)  
    day.setDate(startOfWeek.getDate() \+ i)  
    return day  
  })

  const hours \= Array.from({ length: 24 }, (\_, i) \=\> i)

  const getEventsForDayAndHour \= (date: Date, hour: number) \=\> {  
    return events.filter((event) \=\> {  
      const eventDate \= new Date(event.startTime)  
      const eventHour \= eventDate.getHours()  
      return (  
        eventDate.getDate() \=== date.getDate() &&  
        eventDate.getMonth() \=== date.getMonth() &&  
        eventDate.getFullYear() \=== date.getFullYear() &&  
        eventHour \=== hour  
      )  
    })  
  }

  return (  
    \<Card className="overflow-auto"\>  
      \<div className="grid grid-cols-8 border-b"\>  
        \<div className="border-r p-2 text-center text-xs font-medium sm:text-sm"\>Time\</div\>  
        {weekDays.map((day) \=\> (  
          \<div  
            key={day.toISOString()}  
            className="border-r p-2 text-center text-xs font-medium last:border-r-0 sm:text-sm"  
          \>  
            \<div className="hidden sm:block"\>{day.toLocaleDateString("en-US", { weekday: "short" })}\</div\>  
            \<div className="sm:hidden"\>{day.toLocaleDateString("en-US", { weekday: "narrow" })}\</div\>  
            \<div className="text-\[10px\] text-muted-foreground sm:text-xs"\>  
              {day.toLocaleDateString("en-US", { month: "short", day: "numeric" })}  
            \</div\>  
          \</div\>  
        ))}  
      \</div\>  
      \<div className="grid grid-cols-8"\>  
        {hours.map((hour) \=\> (  
          \<\>  
            \<div  
              key={\`time-${hour}\`}  
              className="border-b border-r p-1 text-\[10px\] text-muted-foreground sm:p-2 sm:text-xs"  
            \>  
              {hour.toString().padStart(2, "0")}:00  
            \</div\>  
            {weekDays.map((day) \=\> {  
              const dayEvents \= getEventsForDayAndHour(day, hour)  
              return (  
                \<div  
                  key={\`${day.toISOString()}-${hour}\`}  
                  className="min-h-12 border-b border-r p-0.5 transition-colors hover:bg-accent/50 last:border-r-0 sm:min-h-16 sm:p-1"  
                  onDragOver={(e) \=\> e.preventDefault()}  
                  onDrop={() \=\> onDrop(day, hour)}  
                \>  
                  \<div className="space-y-1"\>  
                    {dayEvents.map((event) \=\> (  
                      \<EventCard  
                        key={event.id}  
                        event={event}  
                        onEventClick={onEventClick}  
                        onDragStart={onDragStart}  
                        onDragEnd={onDragEnd}  
                        getColorClasses={getColorClasses}  
                        variant="default"  
                      /\>  
                    ))}  
                  \</div\>  
                \</div\>  
              )  
            })}  
          \</\>  
        ))}  
      \</div\>  
    \</Card\>  
  )  
}

// Day View Component  
function DayView({  
  currentDate,  
  events,  
  onEventClick,  
  onDragStart,  
  onDragEnd,  
  onDrop,  
  getColorClasses,  
}: {  
  currentDate: Date  
  events: Event\[\]  
  onEventClick: (event: Event) \=\> void  
  onDragStart: (event: Event) \=\> void  
  onDragEnd: () \=\> void  
  onDrop: (date: Date, hour: number) \=\> void  
  getColorClasses: (color: string) \=\> { bg: string; text: string }  
}) {  
  const hours \= Array.from({ length: 24 }, (\_, i) \=\> i)

  const getEventsForHour \= (hour: number) \=\> {  
    return events.filter((event) \=\> {  
      const eventDate \= new Date(event.startTime)  
      const eventHour \= eventDate.getHours()  
      return (  
        eventDate.getDate() \=== currentDate.getDate() &&  
        eventDate.getMonth() \=== currentDate.getMonth() &&  
        eventDate.getFullYear() \=== currentDate.getFullYear() &&  
        eventHour \=== hour  
      )  
    })  
  }

  return (  
    \<Card className="overflow-auto"\>  
      \<div className="space-y-0"\>  
        {hours.map((hour) \=\> {  
          const hourEvents \= getEventsForHour(hour)  
          return (  
            \<div  
              key={hour}  
              className="flex border-b last:border-b-0"  
              onDragOver={(e) \=\> e.preventDefault()}  
              onDrop={() \=\> onDrop(currentDate, hour)}  
            \>  
              \<div className="w-14 flex-shrink-0 border-r p-2 text-xs text-muted-foreground sm:w-20 sm:p-3 sm:text-sm"\>  
                {hour.toString().padStart(2, "0")}:00  
              \</div\>  
              \<div className="min-h-16 flex-1 p-1 transition-colors hover:bg-accent/50 sm:min-h-20 sm:p-2"\>  
                \<div className="space-y-2"\>  
                  {hourEvents.map((event) \=\> (  
                    \<EventCard  
                      key={event.id}  
                      event={event}  
                      onEventClick={onEventClick}  
                      onDragStart={onDragStart}  
                      onDragEnd={onDragEnd}  
                      getColorClasses={getColorClasses}  
                      variant="detailed"  
                    /\>  
                  ))}  
                \</div\>  
              \</div\>  
            \</div\>  
          )  
        })}  
      \</div\>  
    \</Card\>  
  )  
}

// List View Component  
function ListView({  
  events,  
  onEventClick,  
  getColorClasses,  
}: {  
  events: Event\[\]  
  onEventClick: (event: Event) \=\> void  
  getColorClasses: (color: string) \=\> { bg: string; text: string }  
}) {  
  const sortedEvents \= \[...events\].sort((a, b) \=\> a.startTime.getTime() \- b.startTime.getTime())

  const groupedEvents \= sortedEvents.reduce(  
    (acc, event) \=\> {  
      const dateKey \= event.startTime.toLocaleDateString("en-US", {  
        weekday: "long",  
        year: "numeric",  
        month: "long",  
        day: "numeric",  
      })  
      if (\!acc\[dateKey\]) {  
        acc\[dateKey\] \= \[\]  
      }  
      acc\[dateKey\].push(event)  
      return acc  
    },  
    {} as Record\<string, Event\[\]\>,  
  )

  return (  
    \<Card className="p-3 sm:p-4"\>  
      \<div className="space-y-6"\>  
        {Object.entries(groupedEvents).map((\[date, dateEvents\]) \=\> (  
          \<div key={date} className="space-y-3"\>  
            \<h3 className="text-xs font-semibold text-muted-foreground sm:text-sm"\>{date}\</h3\>  
            \<div className="space-y-2"\>  
              {dateEvents.map((event) \=\> {  
                const colorClasses \= getColorClasses(event.color)  
                return (  
                  \<div  
                    key={event.id}  
                    onClick={() \=\> onEventClick(event)}  
                    className="group cursor-pointer rounded-lg border bg-card p-3 transition-all hover:shadow-md hover:scale-\[1.01\] animate-in fade-in slide-in-from-bottom-2 duration-300 sm:p-4"  
                  \>  
                    \<div className="flex items-start gap-2 sm:gap-3"\>  
                      \<div className={cn("mt-1 h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3", colorClasses.bg)} /\>  
                      \<div className="flex-1 min-w-0"\>  
                        \<div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"\>  
                          \<div className="min-w-0"\>  
                            \<h4 className="font-semibold text-sm group-hover:text-primary transition-colors sm:text-base truncate"\>  
                              {event.title}  
                            \</h4\>  
                            {event.description && (  
                              \<p className="mt-1 text-xs text-muted-foreground sm:text-sm line-clamp-2"\>  
                                {event.description}  
                              \</p\>  
                            )}  
                          \</div\>  
                          \<div className="flex flex-wrap gap-1"\>  
                            {event.category && (  
                              \<Badge variant="secondary" className="text-xs"\>  
                                {event.category}  
                              \</Badge\>  
                            )}  
                          \</div\>  
                        \</div\>  
                        \<div className="mt-2 flex flex-wrap items-center gap-2 text-\[10px\] text-muted-foreground sm:gap-4 sm:text-xs"\>  
                          \<div className="flex items-center gap-1"\>  
                            \<Clock className="h-3 w-3" /\>  
                            {event.startTime.toLocaleTimeString("en-US", {  
                              hour: "2-digit",  
                              minute: "2-digit",  
                            })}{" "}  
                            \-{" "}  
                            {event.endTime.toLocaleTimeString("en-US", {  
                              hour: "2-digit",  
                              minute: "2-digit",  
                            })}  
                          \</div\>  
                          {event.tags && event.tags.length \> 0 && (  
                            \<div className="flex flex-wrap gap-1"\>  
                              {event.tags.map((tag) \=\> (  
                                \<Badge key={tag} variant="outline" className="text-\[10px\] h-4 sm:text-xs sm:h-5"\>  
                                  {tag}  
                                \</Badge\>  
                              ))}  
                            \</div\>  
                          )}  
                        \</div\>  
                      \</div\>  
                    \</div\>  
                  \</div\>  
                )  
              })}  
            \</div\>  
          \</div\>  
        ))}  
        {sortedEvents.length \=== 0 && (  
          \<div className="py-12 text-center text-sm text-muted-foreground sm:text-base"\>No events found\</div\>  
        )}  
      \</div\>  
    \</Card\>  
  )  
}

# Workspace

ketika klik project & task, home juga ikut ke select  
pada bagian project & task dan approval, buat dalam bentuk table saja, content tetap

Aku berikan kodingan, tiru bungkus tablenya, kolom checklist pada table, interaksi, button filter, sort, export, pagination

"use client";

import { useState, useEffect, useMemo } from "react";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

import { useTheme } from "next-themes";

import { Download, ChevronDown, X, Mail, Twitter, User } from "lucide-react";

export interface Contact {

  id: string;

  name: string;

  email: string;

  connectionStrength: "Very weak" | "Weak" | "Good" | "Very strong";

  twitterFollowers: number;

  description?: string;

}

interface ContactsTableProps {

  title?: string;

  contacts?: Contact\[\];

  onContactSelect?: (contactId: string) \=\> void;

  className?: string;

  enableAnimations?: boolean;

}

const defaultContacts: Contact\[\] \= \[

  {

    id: "1",

    name: "Pierre from Claap",

    email: "pierre@claap.io",

    connectionStrength: "Weak",

    twitterFollowers: 2400,

    description: "Tech entrepreneur and investor"

  },

  {

    id: "2",

    name: "HardwareSavvy",

    email: "hardwaresavvy+andr...",

    connectionStrength: "Very strong",

    twitterFollowers: 8900,

    description: "Hardware specialist"

  },

  {

    id: "3",

    name: "Voiceform",

    email: "harrison@voiceform.c...",

    connectionStrength: "Good",

    twitterFollowers: 5200,

    description: "Voice technology expert"

  },

  {

    id: "4",

    name: "Marketer Milk",

    email: "hi@marketmilk.com",

    connectionStrength: "Good",

    twitterFollowers: 6100,

    description: "Marketing strategist"

  },

  {

    id: "5",

    name: "Allen from CAST AI",

    email: "allen@mail.cast.ai",

    connectionStrength: "Weak",

    twitterFollowers: 3300,

    description: "AI infrastructure lead"

  },

  {

    id: "6",

    name: "Marija Krasnovskytė",

    email: "marija@cast.ai",

    connectionStrength: "Very weak",

    twitterFollowers: 1800,

    description: "Technical advisor"

  },

  {

    id: "7",

    name: "eryn@basistheory.com",

    email: "eryn@basistheory.com",

    connectionStrength: "Very weak",

    twitterFollowers: 2100,

    description: "Security specialist"

  },

  {

    id: "8",

    name: "Brad Patterson",

    email: "brad@basistheory.com",

    connectionStrength: "Good",

    twitterFollowers: 4500,

    description: "Product manager"

  },

  {

    id: "9",

    name: "Sarah Chen",

    email: "sarah.chen@techvault.com",

    connectionStrength: "Very strong",

    twitterFollowers: 12400,

    description: "CEO and founder"

  },

  {

    id: "10",

    name: "David Rodriguez",

    email: "david.rodriguez@innovate.io",

    connectionStrength: "Good",

    twitterFollowers: 7800,

    description: "Lead developer"

  },

  {

    id: "11",

    name: "Emily Watson",

    email: "emily.watson@future.co",

    connectionStrength: "Weak",

    twitterFollowers: 3900,

    description: "Marketing director"

  },

  {

    id: "12",

    name: "James Mitchell",

    email: "james@buildit.dev",

    connectionStrength: "Very strong",

    twitterFollowers: 9200,

    description: "Architect and advisor"

  },

  {

    id: "13",

    name: "Lisa Anderson",

    email: "lisa.anderson@ventures.com",

    connectionStrength: "Good",

    twitterFollowers: 5600,

    description: "Venture investor"

  },

  {

    id: "14",

    name: "Michael Zhang",

    email: "michael@cloudtech.ai",

    connectionStrength: "Weak",

    twitterFollowers: 4100,

    description: "Infrastructure engineer"

  },

  {

    id: "15",

    name: "Jennifer Lee",

    email: "jen@designsystem.io",

    connectionStrength: "Very strong",

    twitterFollowers: 11200,

    description: "Design system lead"

  },

  {

    id: "16",

    name: "Robert Chang",

    email: "robert.chang@quantify.co",

    connectionStrength: "Good",

    twitterFollowers: 6800,

    description: "Analytics expert"

  },

  {

    id: "17",

    name: "Amanda Pierce",

    email: "amanda@growthlab.com",

    connectionStrength: "Weak",

    twitterFollowers: 2900,

    description: "Growth consultant"

  },

  {

    id: "18",

    name: "Christopher Hayes",

    email: "chris.hayes@webscale.io",

    connectionStrength: "Very strong",

    twitterFollowers: 13500,

    description: "Platform engineer"

  },

  {

    id: "19",

    name: "Victoria Moore",

    email: "victoria@datasync.com",

    connectionStrength: "Good",

    twitterFollowers: 7100,

    description: "Data scientist"

  },

  {

    id: "20",

    name: "Nicholas Brown",

    email: "nick@apibase.dev",

    connectionStrength: "Very weak",

    twitterFollowers: 1500,

    description: "API developer"

  },

  {

    id: "21",

    name: "Rebecca Sullivan",

    email: "rebecca.s@innovationlab.io",

    connectionStrength: "Good",

    twitterFollowers: 8300,

    description: "Innovation strategist"

  },

  {

    id: "22",

    name: "Thomas Wright",

    email: "thomas@blockchain.tech",

    connectionStrength: "Weak",

    twitterFollowers: 3700,

    description: "Blockchain developer"

  },

  {

    id: "23",

    name: "Maria Garcia",

    email: "maria.garcia@futuretech.com",

    connectionStrength: "Very strong",

    twitterFollowers: 10800,

    description: "Tech evangelist"

  },

  {

    id: "24",

    name: "Daniel Park",

    email: "daniel@smartsolutions.ai",

    connectionStrength: "Good",

    twitterFollowers: 6400,

    description: "Solutions architect"

  },

  {

    id: "25",

    name: "Sophie Laurent",

    email: "sophie.laurent@design.co",

    connectionStrength: "Weak",

    twitterFollowers: 4200,

    description: "UX lead"

  }

\];

type SortField \= "name" | "connectionStrength" | "twitterFollowers";

type SortOrder \= "asc" | "desc";

export function ContactsTable({

  title \= "Person",

  contacts: initialContacts \= defaultContacts,

  onContactSelect,

  className \= "",

  enableAnimations \= true

}: ContactsTableProps \= {}) {

  const \[selectedContacts, setSelectedContacts\] \= useState\<string\[\]\>(\[\]);

  const \[mounted, setMounted\] \= useState(false);

  const \[currentPage, setCurrentPage\] \= useState(1);

  const \[sortField, setSortField\] \= useState\<SortField | null\>(null);

  const \[sortOrder, setSortOrder\] \= useState\<SortOrder\>("asc");

  const \[showSortMenu, setShowSortMenu\] \= useState(false);

  const \[showFilterMenu, setShowFilterMenu\] \= useState(false);

  const \[showExportMenu, setShowExportMenu\] \= useState(false);

  const \[filterStrength, setFilterStrength\] \= useState\<string | null\>(null);

  const \[selectedContactDetail, setSelectedContactDetail\] \= useState\<Contact | null\>(null);

  const shouldReduceMotion \= useReducedMotion();

  const { theme } \= useTheme();

  const isDark \= theme \=== "dark";

  const ITEMS\_PER\_PAGE \= 10;

  useEffect(() \=\> {

    setMounted(true);

  }, \[\]);

  const handleContactSelect \= (contactId: string) \=\> {

    setSelectedContacts(prev \=\> {

      if (prev.includes(contactId)) {

        return prev.filter(id \=\> id \!== contactId);

      } else {

        return \[...prev, contactId\];

      }

    });

    if (onContactSelect) {

      onContactSelect(contactId);

    }

  };

  const handleSelectAll \= () \=\> {

    if (selectedContacts.length \=== paginatedContacts.length) {

      setSelectedContacts(\[\]);

    } else {

      setSelectedContacts(paginatedContacts.map(c \=\> c.id));

    }

  };

  const handleSort \= (field: SortField) \=\> {

    if (sortField \=== field) {

      setSortOrder(sortOrder \=== "asc" ? "desc" : "asc");

    } else {

      setSortField(field);

      setSortOrder("asc");

    }

    setShowSortMenu(false);

    setCurrentPage(1);

  };

  const handleFilter \= (strength: string | null) \=\> {

    setFilterStrength(strength);

    setShowFilterMenu(false);

    setCurrentPage(1);

  };

  const sortedAndFilteredContacts \= useMemo(() \=\> {

    let filtered \= \[...initialContacts\];

    if (filterStrength) {

      filtered \= filtered.filter(c \=\> c.connectionStrength \=== filterStrength);

    }

    if (\!sortField) {

      return filtered;

    }

    const sorted \= filtered.sort((a, b) \=\> {

      let aVal: string | number \= a\[sortField\];

      let bVal: string | number \= b\[sortField\];

      if (sortField \=== "connectionStrength") {

        const strengthMap \= {

          "Very weak": 0,

          "Weak": 1,

          "Good": 2,

          "Very strong": 3

        };

        aVal \= strengthMap\[aVal as keyof typeof strengthMap\];

        bVal \= strengthMap\[bVal as keyof typeof strengthMap\];

      }

      if (aVal \< bVal) return sortOrder \=== "asc" ? \-1 : 1;

      if (aVal \> bVal) return sortOrder \=== "asc" ? 1 : \-1;

      return 0;

    });

    return sorted;

  }, \[initialContacts, sortField, sortOrder, filterStrength\]);

  const paginatedContacts \= useMemo(() \=\> {

    const startIdx \= (currentPage \- 1\) \* ITEMS\_PER\_PAGE;

    return sortedAndFilteredContacts.slice(startIdx, startIdx \+ ITEMS\_PER\_PAGE);

  }, \[sortedAndFilteredContacts, currentPage\]);

  const totalPages \= Math.ceil(sortedAndFilteredContacts.length / ITEMS\_PER\_PAGE);

  const getStrengthColor \= (strength: string) \=\> {

    if (\!mounted) {

      const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

        "Very weak": {

          bgColor: "bg-red-500/10",

          borderColor: "border-red-500/30",

          textColor: "text-red-400",

          dotColor: "bg-red-400"

        },

        "Weak": {

          bgColor: "bg-orange-500/10",

          borderColor: "border-orange-500/30",

          textColor: "text-orange-400",

          dotColor: "bg-orange-400"

        },

        "Good": {

          bgColor: "bg-blue-500/10",

          borderColor: "border-blue-500/30",

          textColor: "text-blue-400",

          dotColor: "bg-blue-400"

        },

        "Very strong": {

          bgColor: "bg-green-500/10",

          borderColor: "border-green-500/30",

          textColor: "text-green-400",

          dotColor: "bg-green-400"

        }

      };

      return strengthMap\[strength\];

    }

    const strengthMap: Record\<string, { bgColor: string; borderColor: string; textColor: string; dotColor: string }\> \= {

      "Very weak": {

        bgColor: isDark ? "bg-red-500/10" : "bg-red-50",

        borderColor: isDark ? "border-red-500/30" : "border-red-200",

        textColor: isDark ? "text-red-400" : "text-red-600",

        dotColor: isDark ? "bg-red-400" : "bg-red-600"

      },

      "Weak": {

        bgColor: isDark ? "bg-orange-500/10" : "bg-orange-50",

        borderColor: isDark ? "border-orange-500/30" : "border-orange-200",

        textColor: isDark ? "text-orange-400" : "text-orange-600",

        dotColor: isDark ? "bg-orange-400" : "bg-orange-600"

      },

      "Good": {

        bgColor: isDark ? "bg-blue-500/10" : "bg-blue-50",

        borderColor: isDark ? "border-blue-500/30" : "border-blue-200",

        textColor: isDark ? "text-blue-400" : "text-blue-600",

        dotColor: isDark ? "bg-blue-400" : "bg-blue-600"

      },

      "Very strong": {

        bgColor: isDark ? "bg-green-500/10" : "bg-green-50",

        borderColor: isDark ? "border-green-500/30" : "border-green-200",

        textColor: isDark ? "text-green-400" : "text-green-600",

        dotColor: isDark ? "bg-green-400" : "bg-green-600"

      }

    };

    return strengthMap\[strength\];

  };

  const exportToCSV \= () \=\> {

    const headers \= \["Name", "Email", "Connection Strength", "Twitter Followers", "Description"\];

    const rows \= sortedAndFilteredContacts.map(contact \=\> \[

      contact.name,

      contact.email,

      contact.connectionStrength,

      contact.twitterFollowers,

      contact.description || ""

    \]);

    const csvContent \= \[

      headers.join(","),

      ...rows.map(row \=\> row.map(cell \=\> \`"${String(cell).replace(/"/g, '""')}"\`).join(","))

    \].join("\\n");

    const blob \= new Blob(\[csvContent\], { type: "text/csv;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.csv\`;

    link.click();

  };

  const exportToJSON \= () \=\> {

    const jsonContent \= JSON.stringify(sortedAndFilteredContacts, null, 2);

    const blob \= new Blob(\[jsonContent\], { type: "application/json;charset=utf-8;" });

    const link \= document.createElement("a");

    link.href \= URL.createObjectURL(blob);

    link.download \= \`contacts-${new Date().toISOString().split('T')\[0\]}.json\`;

    link.click();

  };

  const shouldAnimate \= enableAnimations && \!shouldReduceMotion;

  const containerVariants \= {

    visible: {

      transition: {

        staggerChildren: 0.04,

        delayChildren: 0.1,

      },

    }

  };

  const rowVariants \= {

    hidden: { 

      opacity: 0, 

      y: 20,

      scale: 0.98,

      filter: "blur(4px)" 

    },

    visible: {

      opacity: 1,

      y: 0,

      scale: 1,

      filter: "blur(0px)",

      transition: {

        type: "spring",

        stiffness: 400,

        damping: 25,

        mass: 0.7,

      },

    },

    exit: {

      opacity: 0,

      y: \-10,

      transition: { duration: 0.2 }

    }

  };

  return (

    \<div className={\`w-full max-w-7xl mx-auto ${className}\`}\>

      \<div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"\>

        \<div className="flex items-center gap-2"\>

        \</div\>

        

        \<div className="flex items-center gap-2 flex-wrap"\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowFilterMenu(\!showFilterMenu)}

              className={\`px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md ${filterStrength ? 'ring-2 ring-primary/30' : ''}\`}

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M2 3H14M4 8H12M6 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

              \</svg\>

              Filter

              {filterStrength && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

            \</button\>

            

            {showFilterMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowFilterMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-44 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleFilter(null)}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${\!filterStrength ? 'bg-muted/30' : ''}\`}

                  \>

                    All Connections

                  \</button\>

                  \<div className="h-px bg-border/30 my-1" /\>

                  {\["Very strong", "Good", "Weak", "Very weak"\].map((strength) \=\> (

                    \<button

                      key={strength}

                      onClick={() \=\> handleFilter(strength)}

                      className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 ${filterStrength \=== strength ? 'bg-muted/30' : ''}\`}

                    \>

                      {strength}

                    \</button\>

                  ))}

                \</div\>

              \</\>

            )}

          \</div\>

          

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowSortMenu(\!showSortMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                \<path d="M3 6L6 3L9 6M6 3V13M13 10L10 13L7 10M10 13V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/\>

              \</svg\>

              Sort {sortField && \<span className="ml-1 text-xs bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5"\>1\</span\>}

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showSortMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowSortMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-48 bg-background border border-border/50 shadow-lg rounded-md z-20 py-1"\>

                  \<button

                    onClick={() \=\> handleSort("name")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "name" ? 'bg-muted/30' : ''}\`}

                  \>

                    Name {sortField \=== "name" && \`(${sortOrder \=== "asc" ? "A-Z" : "Z-A"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("connectionStrength")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "connectionStrength" ? 'bg-muted/30' : ''}\`}

                  \>

                    Connection {sortField \=== "connectionStrength" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                  \<button

                    onClick={() \=\> handleSort("twitterFollowers")}

                    className={\`w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors ${sortField \=== "twitterFollowers" ? 'bg-muted/30' : ''}\`}

                  \>

                    Followers {sortField \=== "twitterFollowers" && \`(${sortOrder \=== "asc" ? "↑" : "↓"})\`}

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

          \<div className="relative"\>

            \<button 

              onClick={() \=\> setShowExportMenu(\!showExportMenu)}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-sm hover:bg-muted/30 transition-colors flex items-center gap-2 rounded-md"

            \>

              \<Download size={14} /\>

              Export

              \<ChevronDown size={14} className="opacity-50" /\>

            \</button\>

            

            {showExportMenu && (

              \<\>

                \<div 

                  className="fixed inset-0 z-10"

                  onClick={() \=\> setShowExportMenu(false)}

                /\>

                \<div className="absolute right-0 mt-1 w-32 bg-background border border-border/50 shadow-lg rounded-md z-20"\>

                  \<button

                    onClick={() \=\> {

                      exportToCSV();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2"

                  \>

                    CSV

                  \</button\>

                  \<button

                    onClick={() \=\> {

                      exportToJSON();

                      setShowExportMenu(false);

                    }}

                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted/50 transition-colors flex items-center gap-2 border-t border-border/30"

                  \>

                    JSON

                  \</button\>

                \</div\>

              \</\>

            )}

          \</div\>

        \</div\>

      \</div\>

      \<div className="bg-background border border-border/50 overflow-hidden rounded-lg relative"\>

        \<div className="overflow-x-auto"\>

          \<div className="min-w-\[1100px\]"\>

            \<div 

              className="px-3 py-3 text-xs font-medium text-muted-foreground/60 bg-muted/5 border-b border-border/30 text-left"

              style={{

                display: 'grid',

                gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                columnGap: '0px'

              }}

            \>

              \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                \<input 

                  type="checkbox" 

                  className="w-4 h-4 rounded border-border/40 cursor-pointer"

                  style={mounted ? {

                    accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                  } : {}}

                  checked={paginatedContacts.length \> 0 && selectedContacts.length \=== paginatedContacts.length}

                  onChange={handleSelectAll}

                /\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>{title}\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 8L6 5L10 9L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Connection Streng...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M2 2H4M2 8H6M2 14H8M10 2V14M14 4V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Twitter Follo...\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                  \<path d="M2 6L8 9L14 6" stroke="currentColor" strokeWidth="1.5"/\>

                \</svg\>

                \<span\>Email Addresses\</span\>

              \</div\>

              \<div className="flex items-center gap-1.5 border-r border-border/20 px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-40"\>

                  \<path d="M3 3H13M3 8H13M3 13H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/\>

                \</svg\>

                \<span\>Description\</span\>

              \</div\>

              \<div className="flex items-center justify-center px-3"\>

                \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-30"\>

                  \<circle cx="8" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="13" cy="8" r="1" fill="currentColor"/\>

                  \<circle cx="3" cy="8" r="1" fill="currentColor"/\>

                \</svg\>

              \</div\>

            \</div\>

            \<AnimatePresence mode="wait"\>

              \<motion.div

                key={\`page-${currentPage}\`}

                variants={shouldAnimate ? containerVariants : {}}

                initial={shouldAnimate ? "hidden" : "visible"}

                animate="visible"

              \>

                {paginatedContacts.map((contact) \=\> (

                  \<motion.div key={contact.id} variants={shouldAnimate ? rowVariants : {}}\>

                    \<div

                      className={\`px-3 py-3.5 group relative transition-all duration-150 border-b border-border/20 ${

                        selectedContacts.includes(contact.id)

                          ? "bg-muted/30" 

                          : "bg-muted/5 hover:bg-muted/20"

                      }\`}

                      style={{

                        display: 'grid',

                        gridTemplateColumns: '40px 220px 160px 140px 200px 1fr 40px',

                        columnGap: '0px',

                        alignItems: 'center'

                      }}

                    \>

                      \<div className="flex items-center justify-center border-r border-border/20 pr-3"\>

                        \<input 

                          type="checkbox" 

                          className="w-4 h-4 rounded border-border/40 cursor-pointer"

                          style={mounted ? {

                            accentColor: isDark ? "rgb(113, 113, 122)" : "rgb(161, 161, 170)"

                          } : {}}

                          checked={selectedContacts.includes(contact.id)}

                          onChange={() \=\> handleContactSelect(contact.id)}

                        /\>

                      \</div\>

                      \<div className="flex items-center gap-2 min-w-0 border-r border-border/20 px-3"\>

                        \<div className="inline-flex items-center gap-2 px-2 py-1 bg-muted/30 rounded-full"\>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="opacity-50 flex-shrink-0"\>

                            \<circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/\>

                            \<path d="M3 14C3 11.5 5 10 8 10C11 10 13 11.5 13 14" stroke="currentColor" strokeWidth="1.5"/\>

                          \</svg\>

                          \<div className="min-w-0"\>

                            \<div className="text-sm text-foreground truncate"\>{contact.name}\</div\>

                          \</div\>

                        \</div\>

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        {(() \=\> {

                          const { bgColor, textColor, dotColor } \= getStrengthColor(contact.connectionStrength);

                          return (

                            \<div className={\`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium ${bgColor} ${textColor} rounded-md\`}\>

                              {contact.connectionStrength \=== "Very strong" ? (

                                \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                  \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                                \</svg\>

                              ) : (

                                \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                              )}

                              {contact.connectionStrength}

                            \</div\>

                          );

                        })()}

                      \</div\>

                      \<div className="flex items-center border-r border-border/20 px-3"\>

                        \<span className="text-sm text-foreground/80"\>

                          {contact.twitterFollowers.toLocaleString()}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<a 

                          href={\`mailto:${contact.email}\`}

                          className="text-sm text-blue-500 hover:text-blue-600 truncate"

                          onClick={(e) \=\> e.stopPropagation()}

                        \>

                          {contact.email}

                        \</a\>

                      \</div\>

                      \<div className="flex items-center min-w-0 border-r border-border/20 px-3"\>

                        \<span className="text-sm text-muted-foreground/80 truncate"\>

                          {contact.description || "—"}

                        \</span\>

                      \</div\>

                      \<div className="flex items-center justify-center px-3"\>

                        \<button

                          onClick={() \=\> setSelectedContactDetail(contact)}

                          className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity cursor-pointer"

                        \>

                          \<svg width="14" height="14" viewBox="0 0 16 16" fill="none"\>

                            \<circle cx="8" cy="3" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="8" r="1.5" fill="currentColor"/\>

                            \<circle cx="8" cy="13" r="1.5" fill="currentColor"/\>

                          \</svg\>

                        \</button\>

                      \</div\>

                    \</div\>

                  \</motion.div\>

                ))}

              \</motion.div\>

            \</AnimatePresence\>

          \</div\>

        \</div\>

        \<AnimatePresence\>

          {selectedContactDetail && (

            \<motion.div

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              transition={{ duration: 0.2 }}

              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center z-10"

              onClick={() \=\> setSelectedContactDetail(null)}

            \>

              \<motion.div

                initial={{ scale: 0.8, opacity: 0, y: 20 }}

                animate={{ scale: 1, opacity: 1, y: 0 }}

                exit={{ scale: 0.8, opacity: 0, y: 20 }}

                transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}

                className="bg-card border border-border rounded-xl p-6 mx-6 shadow-lg relative max-w-md w-full"

                onClick={(e) \=\> e.stopPropagation()}

              \>

                \<button

                  onClick={() \=\> setSelectedContactDetail(null)}

                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-muted/50 hover:bg-muted/70 flex items-center justify-center transition-colors"

                \>

                  \<X className="w-3 h-3 text-muted-foreground" /\>

                \</button\>

                \<div className="space-y-4"\>

                  \<div className="flex items-center gap-3"\>

                    \<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"\>

                      \<User className="w-6 h-6 text-primary" /\>

                    \</div\>

                    \<div\>

                      \<h3 className="text-lg font-semibold text-foreground"\>

                        {selectedContactDetail.name}

                      \</h3\>

                      {(() \=\> {

                        const { bgColor, textColor, dotColor } \= getStrengthColor(selectedContactDetail.connectionStrength);

                        return (

                          \<div className={\`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${bgColor} ${textColor} rounded-md mt-1\`}\>

                            {selectedContactDetail.connectionStrength \=== "Very strong" ? (

                              \<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"\>

                                \<path d="M8 1L3 9H7L8 15L13 7H9L8 1Z"/\>

                              \</svg\>

                            ) : (

                              \<div className={\`w-1.5 h-1.5 rounded-full ${dotColor}\`}\>\</div\>

                            )}

                            {selectedContactDetail.connectionStrength}

                          \</div\>

                        );

                      })()}

                    \</div\>

                  \</div\>

                  \<div className="space-y-3"\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Mail className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Email\</span\>

                      \</div\>

                      \<a 

                        href={\`mailto:${selectedContactDetail.email}\`}

                        className="text-sm text-blue-500 hover:text-blue-600"

                      \>

                        {selectedContactDetail.email}

                      \</a\>

                    \</div\>

                    \<div\>

                      \<div className="flex items-center gap-1.5 mb-1"\>

                        \<Twitter className="w-3.5 h-3.5 text-muted-foreground" /\>

                        \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Twitter Followers\</span\>

                      \</div\>

                      \<p className="text-sm font-medium text-foreground"\>

                        {selectedContactDetail.twitterFollowers.toLocaleString()}

                      \</p\>

                    \</div\>

                    {selectedContactDetail.description && (

                      \<div\>

                        \<div className="flex items-center gap-1.5 mb-1"\>

                          \<span className="text-xs text-muted-foreground uppercase tracking-wide"\>Description\</span\>

                        \</div\>

                        \<p className="text-sm text-muted-foreground"\>

                          {selectedContactDetail.description}

                        \</p\>

                      \</div\>

                    )}

                  \</div\>

                  \<div className="pt-3 border-t border-border/50"\>

                    \<motion.button

                      whileHover={{ scale: 1.02 }}

                      whileTap={{ scale: 0.98 }}

                      className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-medium transition-colors"

                      onClick={() \=\> {

                        window.location.href \= \`mailto:${selectedContactDetail.email}\`;

                      }}

                    \>

                      Send Email

                    \</motion.button\>

                  \</div\>

                \</div\>

              \</motion.div\>

            \</motion.div\>

          )}

        \</AnimatePresence\>

      \</div\>

      {totalPages \> 1 && (

        \<div className="mt-4 flex items-center justify-between px-2"\>

          \<div className="text-xs text-muted-foreground/70"\>

            Page {currentPage} of {totalPages} • {sortedAndFilteredContacts.length} contacts

          \</div\>

          

          \<div className="flex gap-1.5"\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.max(1, prev \- 1))}

              disabled={currentPage \=== 1}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Previous

            \</button\>

            \<button

              onClick={() \=\> setCurrentPage(prev \=\> Math.min(totalPages, prev \+ 1))}

              disabled={currentPage \=== totalPages}

              className="px-3 py-1.5 bg-background border border-border/50 text-foreground text-xs hover:bg-muted/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-md"

            \>

              Next

            \</button\>

          \</div\>

        \</div\>

      )}

    \</div\>

  );

}

# Settings

tambahkan fitur khusus untuk founder table list member yang menggunakan aplikasi, dan bisa crud, untuk isinya name email role password

# Manage

pada fitur onboarding : pada create tambah hire, sertakan juga apa saja task yang bisa ditambahkan, lalu ketika sudah berhasil ditambah bisa diedit juga, lalu tambahkan button centang ayau selesai, dan jika sudah selesai masuk ke activity, karena belum ada fitur activity, tambahkan fitur activity, dalam bentuk list tabel guna ketika onboarding finisih

pada fitur recruitment : buat view dalam bentuk list table juga, gunaka style table seperti yang sudah kamu buat

pada fitur freelance : buat view dalam bentuk list table juga, gunaka style table seperti yang sudah kamu buat

pada fitur hr attendance : jangan dijadikan satu, buat tiga fitur didalamnya ada fitur Lembur didalamnya terdapat list table member lembur gunakan style table yang sudah ada action hr hanya approval jika sudah approve hanya terlihat sebagai activity saja, ada fitur Cuti didalamnya terdapat list table member lembur gunakan style table yang sudah ada hr hanya approval jika sudah approve hanya terlihat sebagai activity saja, ada fitur Cuti didalamnya terdapat list table member lembur gunakan style table yang sudah ada hr hanya approval jika sudah approve hanya terlihat sebagai activity saja. wajib ada search filter date picker. founder bisa create read update dan delete

pada fitur pm dashboard : seharusnya data ini masuk ke fitur hr attendance fitur cuti, jadi pada pm dashboard konten ini hapus saja Pengajuan cuti  
CLCitra Lestari2026-06-17 → 2026-06-18Acara keluarga.  
TolakSetujui

RHRafi Hidayat2026-06-21 → 2026-06-21Urusan pribadi.

TolakSetujui  
