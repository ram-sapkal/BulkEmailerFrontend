import axios from 'axios'
import {useState} from 'react'
import './App.css'


const App = () => {
	const [attachment, setAttachment] = useState<File | null>(null)
	const [csvFile, setCsvFile] = useState<File | null>(null)
	const [subject, setSubject] = useState('')
	const [message, setMessage] = useState('')
	const [status, setStatus] = useState('')
	const [isLoading, setIsLoading] = useState(false)
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8081';

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		if (!csvFile || !subject || !message) {
			setStatus('Error: Please provide a subject, message, and a CSV file.')
			return
		}

		setIsLoading(true)
		setStatus('Processing... Your emails are being sent from the server.')

		const formData = new FormData()
		formData.append('csvFile', csvFile)
		formData.append('subject', subject)
		formData.append('message', message)
		if (attachment) {
			formData.append('attachment', attachment)
		}

		try {
			// Update with your backend API endpoint
			const response = await axios.post(`${apiUrl}/api/emails/send`, formData, {
				headers: {
					'Content-Type': 'multipart/form-data',
				},
			})
			setStatus(`✅ Success: ${response.data}`)
		} catch (error) {
			if (axios.isAxiosError(error) && error.response) {
				setStatus(`❌ Error: ${error.response.data}`)
			} else {
				setStatus('❌ Error: Could not connect to server.')
			}
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<div className="max-w-2xl mx-auto p-8 bg-white shadow-lg rounded-lg mt-10">
			<h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Secure Bulk Email Sender 🚀</h1>
			<form onSubmit={handleSubmit} className="space-y-6">
				{/* Subject and Message Inputs (unchanged) */}
				<div>
					<label htmlFor="subject" className="block text-sm font-medium text-gray-700">
						Email Subject
					</label>
					<input type="text" id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
				</div>
				<div>
					<label htmlFor="message" className="block text-sm font-medium text-gray-700">
						Email Message (HTML is supported)
					</label>
					<textarea
						id="message"
						rows={6}
						value={message}
						onChange={(e) => setMessage(e.target.value)}
						className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
						required></textarea>
				</div>

				{/* File Inputs */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div>
						<label htmlFor="csv-upload" className="block text-sm font-medium text-gray-700">
							Recipient CSV File*
						</label>
						<input
							id="csv-upload"
							type="file"
							accept=".csv"
							onChange={(e) => {
								// Check if files exist and there's at least one file
								if (e.target.files && e.target.files.length > 0) {
									setCsvFile(e.target.files[0])
								}
							}}
							className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
							required
						/>
					</div>
					<div>
						<label htmlFor="attachment-upload" className="block text-sm font-medium text-gray-700">
							Attachment (Optional)
						</label>
						<input
							id="attachment-upload"
							type="file"
							onChange={(e) => {
								const files = e.target.files
								setAttachment(files && files.length > 0 ? files[0] : null)
							}}
							className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
						/>
					</div>
				</div>

				<button
					type="submit"
					disabled={isLoading}
					className="w-full flex justify-center py-3 px-4 border rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400">
					{isLoading ? 'Processing...' : 'Start Sending Emails'}
				</button>
			</form>
			{status && (
				<div className={`mt-4 p-4 rounded-md text-center ${status.includes('Error') || status.includes('❌') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{status}</div>
			)}
		</div>
	)
}

export default App
