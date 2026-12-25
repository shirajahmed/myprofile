const ServiceCard = ({ service: { Icon, title, about } }) => {
  function createMarkup() {
    return {
      __html: about,
    };
  }

  return (
    <div className="flex items-start p-3.5 gap-4">
      <div className="p-2.5 rounded-xl bg-[#7c3aed]/10 text-[#7c3aed] dark:text-[#a78bfa] flex-shrink-0">
        <Icon className="w-7 h-7" />
      </div>
      <div className="min-w-0">
        <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-1">
          {title}
        </h3>
        <p
          className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={createMarkup()}
        />
      </div>
    </div>
  );
};

export default ServiceCard;
