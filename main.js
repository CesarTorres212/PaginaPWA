if ("serviceWorker" in navigator) {
  console.log("Will the service worker register?");
  navigator.serviceWorker.register("sw.js")
    .then((x) => {
      console.log("Yes, it did");
    })
    .catch((x) => {
      console.log(`No, it didn't, this happened: ${x}`);
    });
} else {
  console.log("Service workers are not supported");
}
