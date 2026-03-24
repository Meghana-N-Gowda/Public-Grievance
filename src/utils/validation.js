export const validatePassword = (password) => {
  const requirements = [
    { label: "At least 8 characters", test: (p) => p.length >= 8 },
    { label: "Contains uppercase", test: (p) => /[A-Z]/.test(p) },
    { label: "Contains lowercase", test: (p) => /[a-z]/.test(p) },
    { label: "Contains number", test: (p) => /[0-9]/.test(p) },
    { label: "Special character (@$!%*?&)", test: (p) => /[@$!%*?&]/.test(p) },
  ];

  const results = requirements.map(req => ({
    label: req.label,
    met: req.test(password)
  }));

  const isValid = results.every(res => res.met);

  return { isValid, results };
};
