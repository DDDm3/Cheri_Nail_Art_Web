import { useEffect } from "react";

/**
 * Khoá cuộn trang phía sau khi đang mở hộp thoại.
 *
 * Safari trên iPhone bỏ qua `overflow: hidden` trên <html>/<body> khi vuốt,
 * nên cách chắc chắn là "ghim" body bằng position: fixed tại đúng vị trí đang
 * cuộn, rồi khi mở khoá thì trả trang về chỗ cũ.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const scrollY = window.scrollY;
    const style = document.body.style;
    const previous = {
      position: style.position,
      top: style.top,
      left: style.left,
      right: style.right,
      width: style.width,
      overflow: style.overflow,
    };
    Object.assign(style, {
      position: "fixed",
      top: `-${scrollY}px`,
      left: "0",
      right: "0",
      width: "100%",
      overflow: "hidden",
    });
    return () => {
      Object.assign(style, previous);
      // "instant": trang dùng scroll-behavior: smooth, không muốn thấy trang trượt lại.
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [locked]);
}
