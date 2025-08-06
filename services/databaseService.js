import { database } from "./appwrite";

database;

const databaseService = {
  // list documents
  async listDocuments(dbId, colId, queries = []) {
    try {
      const response = await database.listDocuments(dbId, colId, queries);
      return { data: response.documents || [], error: null };
    } catch (error) {
      console.error("Error fetching documents:", error.message);
      return { error: error.message };
    }
  },
  // create documents
  async createDocument(dbId, colId, id = null, data) {
    try {
      return await database.createDocument(dbId, colId, id || undefined, data);
    } catch (error) {
      return { error: error.message };
    }
  },
  // update document
  async updateDocument(dbId, colId, id, data) {
    try {
      return await database.updateDocument(dbId, colId, id, data);
    } catch (error) {
      console.error("Error updating document ", error.message);
      return { error: error.message };
    }
  },
  // delete document
  async deleteDocument(dbId, colId, id) {
    try {
      await database.deleteDocument(dbId, colId, id);
      return { success: true };
    } catch (error) {
      console.error("Error deleting document ", error.message);
      return { error: error.message };
    }
  },
};

export default databaseService;
