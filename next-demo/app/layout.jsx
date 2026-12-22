import "@thepscreator/rivet-ui/styles.css";
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui",
          margin: "10vh auto",
          maxWidth: 400,
          padding: 16,
        }}
      >
        {children}
      </body>
    </html>
  );
}
