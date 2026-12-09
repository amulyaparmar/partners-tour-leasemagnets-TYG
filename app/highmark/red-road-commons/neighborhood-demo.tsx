const demoUrl = "https://neighborhood.tour.new/?" + new URLSearchParams({
  address: "Verve Charlottesville, Jefferson Park Ave, Charlottesville, VA 22903, USA",
  lat: "38.0315198",
  lng: "-78.5087609",
});

export function NeighborhoodDemoLink() {
  return <a href={demoUrl} target="_blank" rel="noopener noreferrer">Open the Verve Charlottesville neighborhood demo ↗</a>;
}
