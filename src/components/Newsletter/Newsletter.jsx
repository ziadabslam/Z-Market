import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Newsletter.css'

export default function Newsletter(props) {
    return (
        <div className="container my-5 py-5 bg-light rounded shadow-sm text-center">
            <h1 className="mb-3">Get Exclusive Offers On Your Email</h1>
            <p className="mb-4 text-muted">Subscribe to our newsletter and stay updated</p>
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="input-group">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            aria-label="Email"
                        />
                        <button className="btn btn-primary" type="button">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
