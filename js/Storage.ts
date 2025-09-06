export default class Storage<T> {
  private _storageKey: string;

  constructor(storageKey = "quizApp") {
    this._storageKey = storageKey;
  }

  save(data: T) {
    try {
      const serializedData = JSON.stringify(data);
      localStorage.setItem(this._storageKey, serializedData);
      return true;
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      return false;
    }
  }

  load(): T | null {
    try {
      const serializedData = localStorage.getItem(this._storageKey);
      if (serializedData === null) {
        return null;
      }
      return JSON.parse(serializedData);
    } catch (error) {
      console.error("Error loading from localStorage:", error);
      return null;
    }
  }

  clear() {
    try {
      localStorage.removeItem(this._storageKey);
      return true;
    } catch (error) {
      console.error("Error clearing localStorage:", error);
      return false;
    }
  }
}
