import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CategoryCard = ({ icon: Icon, title, description, image }) => {
  return (
    <Link to={`/products?category=${encodeURIComponent(title)}`} className="block h-full">
      <motion.div
        whileHover={{ y: -3 }}
        className="glass-panel group relative h-full min-h-[230px] overflow-hidden rounded-xl border border-border-color bg-[#111] transition-all duration-300 hover:border-primary-accent sm:min-h-[250px]"
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          aria-hidden="true"
          className="absolute inset-y-0 right-0 h-full w-[64%] object-contain object-right p-2 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111] from-28% via-[#111]/90 via-44% to-transparent to-68%" />
        <div className="relative z-10 flex h-full min-h-[230px] w-[58%] flex-col p-4 sm:min-h-[250px] sm:w-[60%] sm:p-6">
          <Icon className="mb-4 h-8 w-8 shrink-0 text-primary-accent" />
          <h3 className="mb-3 font-poppins text-base font-extrabold leading-tight text-white sm:text-xl">{title}</h3>
          <p className="line-clamp-4 text-xs font-medium leading-relaxed text-gray-200 sm:text-sm">{description}</p>
          <span className="mt-auto whitespace-nowrap pt-4 text-xs font-bold text-primary-accent transition-transform group-hover:translate-x-1 sm:text-sm">
            Explore Category <span aria-hidden="true">→</span>
          </span>
        </div>
      </motion.div>
    </Link>
  );
};

export default CategoryCard;
