import React, { useState } from 'react';
import axios from 'axios';

const EmailForm = () => {
  const [file, setFile] = useState(null);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !subject || !message) {
      setStatus('Error: Please fill in all fields and select a CSV file.');
      return;
    }

    setIsLoading(true);
    setStatus('Sending emails... This may take a moment.');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('subject', subject);
    formData.append('message', message);

    try {
      const response = await axios.post('http://localhost:8081/api/emails/send', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setStatus(`✅ Success: ${response.data}`);
    } catch (error) {
      setStatus(`❌ Error: ${error.response ? error.response.data : 'Could not connect to server.'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white shadow-lg rounded-lg mt-10">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Bulk Email Sender 📧</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
            Email Subject
          </label>
          <input
            type="text"
            id="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">
            Email Message
          </label>
          <textarea
            id="message"
            rows="6"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          ></textarea>
        </div>
        <div>
          <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700">
            Upload CSV File (with emails in the first column)
          </label>
          <input
            id="file-upload"
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files[0])}
            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400"
        >
          {isLoading ? 'Processing...' : 'Send Emails'}
        </button>
      </form>
      {status && (
        <div className={`mt-4 p-4 rounded-md text-center ${status.includes('Error') || status.includes('❌') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {status}
        </div>
      )}
    </div>
  );
};

export default EmailForm;