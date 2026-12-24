import { footerLinks } from "../constants";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-5 sm:px-10 px-5">
      <div className="screen-max-width">
        <div>
          <p className="font-semibold text-gray text-xs">Pretty neat right?</p>

          <a
            className="underline text-blue cursor-pointer"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/NigelMarshal"
          >
            {" "}
            Check out my GitHub for more stuff!{" "}
          </a>
        </div>

        <p className="text-gray text-xs mt-5">
          A practice project, not from Apple. 3D model:{" "}
          <a
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
            href="https://sketchfab.com/3d-models/apple-iphone-15-pro-max-black-df17520841214c1792fb8a44c6783ee7"
          >
            Apple iPhone 15 Pro Max Black
          </a>{" "}
          by{" "}
          <a
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
            href="https://sketchfab.com/Polyman_3D"
          >
            polyman
          </a>
          ,{" "}
          <a
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
            href="https://creativecommons.org/licenses/by/4.0/"
          >
            CC BY 4.0
          </a>
          , with changed colours and screen.
        </p>

        <div className="bg-neutral-700 my-5 h-[1px] w-full" />

        <div className="flex md:flex-row flex-col md:items-center justify-between">
          <p className="font-semibold text-gray text-xs">
            Copyright @ {currentYear} Apple Inc. All rights reserved.
          </p>
          <ul className="flex flex-wrap">
            {footerLinks.map((link, i) => (
              <li key={link} className="font-semibold text-gray text-xs">
                {link}{" "}
                {i !== footerLinks.length - 1 && (
                  <span className="mx-2"> | </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
