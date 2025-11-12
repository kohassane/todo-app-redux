// Action pour ajouter une tâche
export const addTask = (description) => ({
  type: 'ADD_TASK',
  payload: {
    id: Math.random(), // Utiliser une meilleure méthode pour les ID dans une vraie app
    description,
    isDone: false,
  },
});

// Action pour marquer une tâche comme faite/non faite
export const toggleTask = (id) => ({
  type: 'TOGGLE_TASK',
  payload: { id },
});

// Action pour modifier le texte d'une tâche
export const editTask = (id, description) => ({
  type: 'EDIT_TASK',
  payload: { id, description },
});

// Action pour changer le filtre d'affichage
export const filterTasks = (filter) => ({
  type: 'FILTER_TASKS',
  payload: { filter },
});
