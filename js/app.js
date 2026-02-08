console.log("hello", Redux);

document.querySelector("#mobile-store").innerHTML = store.getState().mobile;

store.subscribe(() => {
  document.querySelector("#mobile-store").innerHTML = store.getState().mobile;
});

document.querySelector("#buy-mobile").addEventListener("click", () => {
  store.dispatch(buyMobile(1));
});

// console.log(store);

// store.dispatch(buyMobile(10));
// store.dispatch(refundMobile());
// store.dispatch(buyLaptop(5));
// store.dispatch(buyProducts());

// console.log(store.getState());
