import style from "./Footer.module.css";
const Footer = ({ socLinks, title }) => {
  return (
    <>
      <footer className={style.footer}>
        <div className={style.footercontent}>
          <div>{title}</div>
          <div className={style.footercomponents}>
            {socLinks.map((item) => (
              <div key={item}>
                <a href="#">{item}</a>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
