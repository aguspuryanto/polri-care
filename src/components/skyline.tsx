/** Siluet kota dengan Monas di tengah. Warna mengikuti currentColor. */
export function Skyline({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" fill="currentColor" className={className}>
      <path opacity=".4" d="M0 130V82h18V62h22v26h14V48h26v34h16V66h20v30h30V74h24v56h60V78h22V58h26v32h16V38h28v46h18V60h24v28h16V70h20v60z"/>
      <path opacity=".8" d="M0 130v-26h24V90h20v18h22V84h8v-8h10v8h8v24h26v-12h22v14h32v20h56v-24h24v14h20V88h22v18h18V80h6v-8h12v8h6v28h24V96h22v14h18v20z"/>
      <path d="M200 14c5 6 5 10 2 14h-4c-3-4-3-8 2-14zM195 29h10v5h-10zM197 35h6l3 69h-12zM184 104h32l6 8h-44zM172 113h56v17h-56z"/>
    </svg>
  );
}
