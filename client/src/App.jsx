import { useEffect } from "react";
import { getMe } from "./services/auth.services";
import useAuthStore from "./hooks/stores/useAuthStore";
import useCartStore from "./hooks/stores/useCartStore";
import { getCart } from "./services/cart.services";

function App() {
  const { setAuthLoading, setAuthUser, setAuthToken, INERTIA_SHOP_TOKEN } =
    useAuthStore();

  const { setCartItems, cart } = useCartStore();
  console.log(cart);

  useEffect(() => {
    const fetchUser = async () => {
      if (!INERTIA_SHOP_TOKEN) {
        setAuthLoading(false);
        return;
      }
      const response = await getMe();
      const responseCart = await getCart();
      setAuthUser(response.data);
      setAuthToken(INERTIA_SHOP_TOKEN);
      setAuthLoading(false);
      setCartItems(responseCart?.data);
    };

    fetchUser();
  }, []);

  return (
    <>
      <Router />
    </>
  );
}

export default App;
