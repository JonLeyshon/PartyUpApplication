const Footer = () => {
  return (
    <>
      <div>
        <p className="text-xl md:text-2xl font-bold">PARTYUP</p>
      </div>
      {/* Disclaimer */}
      <div>
        <p className="text-xs md:text-sm lg:text-lg font-bold text-center max-w-[50vw]">
          Game data, images, and videos provided by IGDB via the IGDB API.
        </p>
      </div>
    </>
  );
};

export default Footer;
