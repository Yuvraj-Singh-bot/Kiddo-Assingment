export function handleAction(action: any) {
  if (!action) return;

  switch (action.type) {
    case "NAVIGATE":
      console.log("Navigate to:", action.target);
      break;

    case "ADD_TO_CART":
      console.log("Add to cart:", action.productId);
      break;

    case "OPEN_URL":
      console.log("Open URL:", action.url);
      break;

    default:
      console.warn("Unknown action:", action.type);
  }
}
