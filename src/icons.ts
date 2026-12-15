const paths={
  moon:"M21 14A10 10 0 0 1 10 3a9 9 0 1 0 11 11Z",
  type:"M3 8V4h18v4M12 4v16m-4 0h8",
  photo:"M3 4h18v16H3ZM3 17l5-5 3 3 5-6 5 6M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  sound:"M3 10v4m4-8v12m5-16v20m5-14v8m4-6v4",
  spark:"M10 3q1 9 9 10-8 1-9 9-1-8-8-9 7-1 8-10ZM19 2v6m-3-3h6",
  share:"M8 10l8-5M8 14l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
  shuffle:"M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 4.5-3M14 9c1-2 2-3 4-3h3m-3-3 3 3-3 3",
  copy:"M9 9h12v12H9ZM15 6V3H3v12h3",
  sun:"M12 17a5 5 0 1 0 0-10 5 5 0 1 0 0 10M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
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
