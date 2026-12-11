import React from "react";
import styles from "./Info.module.scss";
import { useClipboard } from "./hooks/useClipboard";
import { CiDesktopMouse1 } from "react-icons/ci";
import { Slide, toast, ToastContainer } from "react-toastify";

export interface InfoProps {
    description: string;
    items: {title: string, value: string | number}[];
}

export const Info: React.FC<InfoProps> = ({description, items}) => {
  const [copyToClipboard] = useClipboard();
  const clipboard = async (event: React.MouseEvent<HTMLSpanElement>) => {
    const clipboardValue = event.currentTarget.dataset.clipboard;
    await copyToClipboard(clipboardValue || "");
    toast.info("Значение скопировано в буфер");
  }

  return (
    <>
      <div className={styles.infoWrapper}>
        <div className={styles.description}>{description}</div>
        <div className={styles.info}>
            {items.map(item => (
              <div className={styles.infoItem}>
                <div>{item.title}</div>
                <div>
                  <div>{item.value}</div>
                  <div data-clipboard={item.value} onClick={clipboard}>
                    <CiDesktopMouse1 size={18} />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      <ToastContainer toastStyle={{background: "#333", fontFamily: "inherit"}} transition={Slide} autoClose={1000} closeOnClick={false} rtl={false} theme="dark" position="bottom-center" hideProgressBar newestOnTop pauseOnFocusLoss draggable pauseOnHover />
    </>
  )
}