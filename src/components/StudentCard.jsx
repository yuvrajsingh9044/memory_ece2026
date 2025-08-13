import React from "react";

const badgeTooltip = {
  "↘️": { text: "Branch Change - IN", color: "bg-green-100 text-green-700 border-green-400" },
  "↖️": { text: "Branch Change - OUT", color: "bg-red-100 text-red-700 border-red-400" },
  "❌": { text: "Year Back / Left", color: "bg-gray-100 text-gray-700 border-gray-400" },
  "📶": { text: "Leteral Entery", color: "bg-green-100 text-green-700 border-green-400" },
};

const StudentCard = ({ name, photo, email, instagram, linkedin, facebook, github, phone, quote, badge }) => {
  const badgeStyle = badgeTooltip[badge];

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="900"
      data-aos-delay="100"
      className="relative bg-gradient-to-br from-white via-indigo-50 to-purple-50 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 text-center"
    >
      {/* Badge with Tooltip */}
      {badge && badgeStyle && (
        <div
          className={`absolute top-2 left-2 px-2 py-1 text-sm rounded-full border font-semibold z-10 ${badgeStyle.color}`}
          title={badgeStyle.text}
        >
          {badge}
        </div>
      )}

      {/* Profile Image */}
      <div className="w-28 h-28 mx-auto mb-4">
        <img
          src={photo}
          alt={name}
          className="w-full h-full rounded-full border-4 border-purple-400 object-cover shadow"
        />
      </div>

      {/* Name and Quote */}
      <h3 className="text-lg font-bold text-gray-800">{name}</h3>
      <p className="text-sm italic text-gray-600 mt-1">"{quote}"</p>

      {/* Social Media & Contact Icons */}
      <div className="flex justify-center gap-6 mt-5 text-xl">
        {email && (
          <a href={`mailto:${email}`} title={email} target="_blank" rel="noreferrer">
            <i className="fas fa-envelope text-red-500 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {instagram && (
          <a href={instagram} target="_blank" title="Instagram" rel="noreferrer">
            <i className="fab fa-instagram text-pink-500 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {facebook && (
          <a href={facebook} target="_blank" title="Facebook" rel="noreferrer">
            <i className="fab fa-facebook text-blue-700 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" title="LinkedIn" rel="noreferrer">
            <i className="fab fa-linkedin text-blue-600 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {github && (
          <a href={github} target="_blank" title="GitHub" rel="noreferrer">
            <i className="fab fa-github text-gray-800 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {phone && (
          <a href={`tel:${phone}`} title={phone} rel="noreferrer">
            <i className="fas fa-phone text-green-500 hover:scale-110 transition-transform"></i>
          </a>
        )}
      </div>
    </div>
  );
};

export default StudentCard;
