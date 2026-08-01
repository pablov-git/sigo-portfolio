export default function Banner() {
  return (
    <div className="w-full h-56 md:h-72 rounded-xl overflow-hidden mt-12 bg-neutral-200">
      <img
        src="/images/ChallengeBanner.jpg"
        alt="Banner del reto"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
