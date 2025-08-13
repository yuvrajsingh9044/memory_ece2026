import React from "react";

const FacultyCard = ({ name, designation, photo, email, linkedin, phone, quote, subjects, facebook, instagram }) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-duration="800"
      data-aos-offset="150"
      className="bg-gradient-to-br from-white via-indigo-50 to-purple-50 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 text-center"
    >
      {/* Profile Image */}
      <div className="w-28 h-28 mx-auto mb-3">
        <img
          src={photo}
          alt={name}
          className="w-full h-full rounded-full border-4 border-indigo-400 object-cover shadow"
        />
      </div>

      {/* Name & Designation */}
      <h3 className="text-xl font-bold text-gray-800">{name}</h3>
      <p className="text-sm text-purple-600 font-medium">{designation}</p>

      {/* Quote */}
      {quote && <p className="text-sm italic text-gray-600 mt-1">"{quote}"</p>}

      {/* Subjects Taught */}
      {subjects && subjects.length > 0 && (
        <div className="mt-4 text-sm text-gray-700">
          <p className="font-semibold mb-1 text-indigo-600">📘 Subjects Taught:</p>
          <ul className="list-disc list-inside space-y-1">
            {subjects.map((subject, index) =>
              subject.name && subject.session ? (
                <li key={index}>
                  <span className="font-medium">{subject.name}</span> —{" "}
                  <span className="italic">{subject.session}</span>
                </li>
              ) : null
            )}
          </ul>
        </div>
      )}

      {/* Contact Icons */}
      <div className="flex justify-center flex-wrap gap-5 mt-5 text-xl">
        {email && (
          <a href={`mailto:${email}`} target="_blank" rel="noreferrer" title={email}>
            <i className="fas fa-envelope text-red-500 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noreferrer" title="LinkedIn">
            <i className="fab fa-linkedin text-blue-600 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {facebook && (
          <a href={facebook} target="_blank" rel="noreferrer" title="Facebook">
            <i className="fab fa-facebook text-blue-700 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {instagram && (
          <a href={instagram} target="_blank" rel="noreferrer" title="Instagram">
            <i className="fab fa-instagram text-pink-500 hover:scale-110 transition-transform"></i>
          </a>
        )}
        {phone && (
          <a href={`tel:${phone}`} rel="noreferrer" title={phone}>
            <i className="fas fa-phone text-green-500 hover:scale-110 transition-transform"></i>
          </a>
        )}
      </div>
    </div>
  );
};

export default FacultyCard;