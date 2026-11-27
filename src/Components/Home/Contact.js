import React, { useRef, useState } from 'react';

// Web3Forms access key (messages go to sagorahammed1562@gmail.com)
const ACCESS_KEY = '8cf30127-3deb-4940-866c-b3f98ce80388';

const Contact = () => {

    const form = useRef();
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState(null); // { type: 'success' | 'error', text }

    const sendEmail = async (e) => {
        e.preventDefault();
        setSending(true);
        setStatus(null);

        const data = new FormData(form.current);
        data.append('access_key', ACCESS_KEY);
        data.append('from_name', 'Portfolio Contact Form');

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: data,
            });
            const json = await res.json();
            if (json.success) {
                setStatus({ type: 'success', text: 'Message sent successfully! Thank you, I will get back to you soon.' });
                form.current.reset();
            } else {
                setStatus({ type: 'error', text: json.message || 'Something went wrong. Please try again.' });
            }
        } catch (err) {
            setStatus({ type: 'error', text: 'Network error. Please try again.' });
        } finally {
            setSending(false);
        }
    };

    return (
        <div id='contact'>
            <h1 className='text-3xl font-bold mt-10'>Contact Us</h1>
        <div class="card mb-10 m-auto mt-16 flex-shrink-0 w-full max-w-2xl shadow-2xl bg-base-100">
      <div class="card-body">
          <form ref={form} onSubmit={sendEmail}>
        <div class="form-control">
          <label class="label">
            <span class="label-text">Your Name</span>
          </label>
          <input name='name' required type="text" placeholder="Name" class="input input-bordered" />
        </div>
        <div class="form-control">
          <label class="label">
            <span class="label-text">Your Eamil</span>
          </label>
          <input name='email' required type="email" placeholder="Eamil" class="input input-bordered" />
         
        </div>
        <div class="form-control">
          <label class="label">
            <span class="label-text">Subject</span>
          </label>
          <input name='subject' type="text" placeholder="Subject" class="input input-bordered mb-5" />
         
        </div>
        <div>
        <textarea name='message' required class="textarea textarea-bordered w-full h-full" placeholder="Bio"></textarea>
        </div>
        {status && (
          <div class={`alert mt-6 ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}>
            <span>{status.type === 'success' ? '✅ ' : '❌ '}{status.text}</span>
          </div>
        )}
        <div class="form-control mt-6">
          <button class="btn btn-primary" disabled={sending}>{sending ? 'Sending...' : 'Submit'}</button>
        </div>
        </form>
      </div>
    </div>
    </div>
  
    );
};

export default Contact;