(() => {
  const units = [
    { code: "in", label: "inch (in)", singular: "inch", plural: "inches", searchLabel: "inches", aliases: ["inch", "inches", "in"], meters: 0.0254 },
    { code: "cm", label: "centimeter (cm)", singular: "centimeter", plural: "centimeters", searchLabel: "cm", aliases: ["centimeter", "centimeters", "cm"], meters: 0.01 },
    { code: "mm", label: "millimeter (mm)", singular: "millimeter", plural: "millimeters", searchLabel: "mm", aliases: ["millimeter", "millimeters", "mm"], meters: 0.001 },
    { code: "m", label: "meter (m)", singular: "meter", plural: "meters", searchLabel: "meters", aliases: ["meter", "meters", "m"], meters: 1 },
    { code: "ft", label: "foot (ft)", singular: "foot", plural: "feet", searchLabel: "feet", aliases: ["foot", "feet", "ft"], meters: 0.3048 }
  ];
  const unitsByCode = Object.fromEntries(units.map(unit => [unit.code, unit]));
  // Both search areas use this list; add each available converter here.
  const converters = [
    { from: "in", to: "in", href: "inches-to-inches.html" },
    { from: "in", to: "cm", href: "index.html", popular: true },
    { from: "in", to: "mm", href: "inches-to-mm.html", popular: true },
    { from: "in", to: "m", href: "inches-to-meters.html" },
    { from: "in", to: "ft", href: "inches-to-feet.html" },
    { from: "cm", to: "in", href: "cm-to-inches.html", popular: true },
    { from: "cm", to: "cm", href: "cm-to-cm.html" },
    { from: "cm", to: "mm", href: "cm-to-mm.html" },
    { from: "cm", to: "m", href: "cm-to-meters.html", popular: true },
    { from: "cm", to: "ft", href: "cm-to-feet.html" },
    { from: "mm", to: "in", href: "mm-to-inches.html", popular: true },
    { from: "mm", to: "cm", href: "mm-to-cm.html" },
    { from: "mm", to: "mm", href: "mm-to-mm.html" },
    { from: "mm", to: "m", href: "mm-to-meters.html" },
    { from: "mm", to: "ft", href: "mm-to-feet.html" },
    { from: "m", to: "in", href: "meters-to-inches.html" },
    { from: "m", to: "cm", href: "meters-to-cm.html", popular: true },
    { from: "m", to: "mm", href: "meters-to-mm.html" },
    { from: "m", to: "m", href: "meters-to-meters.html" },
    { from: "m", to: "ft", href: "meters-to-feet.html", popular: true },
    { from: "ft", to: "in", href: "feet-to-inches.html" },
    { from: "ft", to: "cm", href: "feet-to-cm.html" },
    { from: "ft", to: "mm", href: "feet-to-mm.html" },
    { from: "ft", to: "m", href: "feet-to-meters.html", popular: true },
    { from: "ft", to: "ft", href: "feet-to-feet.html" }
  ].map(converter => ({
    ...converter,
    name: `${unitsByCode[converter.from].plural} to ${unitsByCode[converter.to].plural}`,
    label: `${unitsByCode[converter.from].searchLabel} to ${unitsByCode[converter.to].searchLabel}`
  }));

  window.converterData = { units, converters };
})();
