
// draft results loader 
export async function loadDraftData(path = 'data/draft_results.json') {
  try {
    const response = await fetch(path);
    const data = await response.json();

    // Clean or normalize data as needed
    return data;
  } catch (error) {
    console.error("Error loading JSON data:", error);
    return [];
  }
}