import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Enquiry } from '../../lib/supabaseTypes';
import './EnquiryList.css';

export default function EnquiryList() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching enquiries:', error);
    } else {
      setEnquiries(data || []);
    }

    setLoading(false);
  };

  if (loading) {
    return <div className="loading">Loading enquiries...</div>;
  }

  return (
    <div className="enquiry-list-page">
      <h1>Enquiries</h1>

      <div className="enquiry-table-container">
        <table className="enquiry-table">
          <thead>
            <tr>
              <th>Sender</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Service</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((enquiry) => (
              <tr key={enquiry.id}>
                <td>{enquiry.full_name}</td>
                <td>{enquiry.email_address}</td>
                <td>{enquiry.subject}</td>
                <td>{enquiry.service_of_interest}</td>
                <td className="message-cell">{enquiry.message}</td>
                <td>{new Date(enquiry.created_at || '').toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {enquiries.length === 0 && (
        <p className="no-results">No enquiries found</p>
      )}
    </div>
  );
}