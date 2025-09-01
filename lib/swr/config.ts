export const swrConfig = {
  revalidateOnFocus: false,    // Geen refetch bij tab switch
  revalidateOnReconnect: true, // Wel bij internet reconnect
  dedupingInterval: 5000,      // Dedupe requests binnen 5 sec
  errorRetryCount: 3,          // 3x retry bij error
}
