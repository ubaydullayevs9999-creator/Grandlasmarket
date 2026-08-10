import { useModal } from "../../context/ModalContext";
import CallbackModal from "./CallbackModal";
import BuyOneClickModal from "./BuyOneClickModal";
import CartAddedModal from "./CartAddedModal";
import OrderConfirmedModal from "./OrderConfirmedModal";
import ReviewModal from "./ReviewModal";

export default function ModalRoot() {
  const { activeModal } = useModal();

  if (!activeModal) return null;

  switch (activeModal) {
    case "callback":
      return <CallbackModal />;
    case "buyOneClick":
      return <BuyOneClickModal />;
    case "cartAdded":
      return <CartAddedModal />;
    case "orderConfirmed":
      return <OrderConfirmedModal />;
    case "review":
      return <ReviewModal />;
    default:
      return null;
  }
}
