/**
 * Контракт глобальной обработки ошибок из тестового задания.
 * Конкретная реализация живёт в слое app, где она связана с подпиской на
 * Zustand-стор; потребители зависят только от этого интерфейса.
 */
export interface ErrorService {
  handleError: (message: string) => void
  clearError: () => void
}
