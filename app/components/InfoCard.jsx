export default function InfoCard({ title, value }) {
  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>{title}</h3>
      <p style={valueStyle}>{value}</p>
    </div>
  );
}

const cardStyle = {
  backgroundColor: '#f1f5f9',
  padding: '20px 30px',
  borderRadius: '12px',
  textAlign: 'center',
  minWidth: '280px',
};

const titleStyle = {
  fontSize: '18px',
  fontWeight: '600',
  color: '#1e293b',
  marginBottom: '8px',
};

const valueStyle = {
  fontSize: '20px',
  color: '#111827',
};
