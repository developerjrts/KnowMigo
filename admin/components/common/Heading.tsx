const Heading = ({ text }: { text: string }) => {
  return (
    <h1 className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent text-4xl font-bold text-[#333]">
      {text}
    </h1>
  );
};

export default Heading;
