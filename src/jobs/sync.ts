for (let page = 1; page <= 300; page++) {
  if (page === 4) console.error("Failed to map shipment at page", page)
  console.log("Processing page", page)
}
throw new AggregateError([new Error("Invalid shipment")], "Sync incomplete")
