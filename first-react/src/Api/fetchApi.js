const fetchApi =  "https://podcast-api.netlify.app/";

export const fetchData = async () => {
   const waitingToFetch = await fetch(`${fetchApi}/shows`);
      if (!waitingToFetch.ok) {
        throw new Error("Failed to fetch data");
      }
    return waitingToFetch.json();
}