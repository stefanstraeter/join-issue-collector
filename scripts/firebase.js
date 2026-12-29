const BASE_URL = "https://join-7c944-default-rtdb.europe-west1.firebasedatabase.app/";

/**
 * Fetches data from the Firebase Realtime Database.
 * @param {string} [path=""] The path in the database to fetch data from.
 * @return {Promise<null|any>} The fetched data as a JSON object, or null if an error occurred.
 */
async function getData(path = "") {
  try {
    let response = await fetch(BASE_URL + path + ".json");
    if (!response.ok) {
      console.error("Error loading data:", response.status);
      return;
    }
    let responseToJson = await response.json();
    return responseToJson;
  } catch (error) {
    console.error("Error loading data:", error);
    return null;
  }
}

/**
 * Posts data to the Firebase Realtime Database.
 * @param {string} [path="users"] The path in the database to post data to.
 * @param {Object} [data={}] The data to be posted.
 * @return {Promise<any>} The response from the server as a JSON object.
 */
async function postData(path, data) {
  try {
    let response = await fetch(BASE_URL + path + ".json", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      console.error("Error saving data:", response.status);
      return;
    }
    return await response.json();
  } catch (error) {
    console.error("Error saving data:", error);
  }
}

/**
 * Writes data to a given path in the Firebase Realtime Database.
 * Creates the entry if it does not exist, otherwise replaces it completely.
 * @param {string} path The path in the database, e.g. "tasks/task1".
 * @param {Object} data The complete data to store at this path.
 * @return {Promise<any|undefined>} The stored data, or undefined if an error occurred.
 */
async function putData(path, data) {
  try {
    let response = await fetch(BASE_URL + path + ".json", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      console.error("Error saving data:", response.status);
      return;
    }
    return await response.json();
  } catch (error) {
    console.error("Error saving data:", error);
  }
}

/**
 * Deletes the data at a given path in the Firebase Realtime Database.
 * Everything below this path is removed as well.
 * @param {string} path The path in the database, e.g. "tasks/task1".
 * @return {Promise<void>}
 */
async function deleteData(path) {
  try {
    let response = await fetch(BASE_URL + path + ".json", {
      method: "DELETE",
    });
    if (!response.ok) {
      console.error("Error deleting data:", response.status);
      return;
    }
  } catch (error) {
    console.error("Error deleting data:", error);
  }
}
