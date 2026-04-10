export const index = (req, res) => {
  res.json({ message: 'Lista de tests' });
};

export const submit = (req, res) => {
  res.json({ message: 'Test enviado' });
};

export const result = (req, res) => {
  res.json({ message: 'Resultado del test' });
};

export const saveResult = (req, res) => {
  res.json({ message: 'Resultado guardado' });
};

export const createRoutineRedirect = (req, res) => {
  res.json({ message: 'Redirigir a crear rutina' });
};

export const show = (req, res) => {
  res.json({ message: `Test de tipo ${req.params.type}` });
};