import React from 'react';

const AttributeComparison = ({ mentee, mentor }) => {
  const compare = (key) => mentee[key] === mentor[key];

  return (
    <div className="comparison-box">
      <h3>Attribute Comparison: You vs. {mentor.name}</h3>
      <ul>
        <li>
          {compare('college') ? '✅' : '❌'} College: {mentor.college}
        </li>
        <li>
          {compare('domain') ? '✅' : '❌'} Domain: {mentor.domain}
        </li>
        <li>
          {compare('location') ? '✅' : '❌'} Location: {mentor.location}
        </li>
        <li>
            ✅ Skills Overlap: {mentor.skills.filter(s => mentee.skills.includes(s)).join(', ')}
        </li>
      </ul>
    </div>
  );
};

export default AttributeComparison;