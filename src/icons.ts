const paths={
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14M12 17h.01',
  reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  left:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',
  adjust:'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  minus:'M5 12h14',plus:'M5 12h14M12 5v14',
  full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 7v3',
  close:'M5 5l14 14M19 5 5 19',
  play:'M7 4l12 8-12 8Z',pause:'M8 5v14M16 5v14'
}
export const icon=(key:string)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[key as keyof typeof paths]+'"/></svg>'
