import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../user/UserContext';
import { Card, Form, FormControl, Button } from 'react-bootstrap';
import './AddPost.css';

const AddPost = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [files, setFiles] = useState([]);
    const { user } = useUser();
    const navigate = useNavigate();

    const handleFileChange = (event) => {
        setFiles(event.target.files);
    };

    // ✅ Title validation (5–50 chars, only allowed characters)
    const handleTitleChange = (event) => {
        const value = event.target.value;
        const allowedChars = /^[A-Za-z0-9\s.,!?'-+=]*$/;

        if (value.length <= 50) {  // limit length live
            if (allowedChars.test(value)) {
                setTitle(value);
            } else {
                alert("Title contains invalid characters.");
            }
        } else {
            alert("Title cannot exceed 50 characters.");
        }
    };

    // ✅ Description validation (live limit 200 chars)
    const handleDescriptionChange = (event) => {
        const value = event.target.value;

        if (value.length <= 200) {
            setDescription(value);
        } else {
            alert("Description cannot exceed 200 characters.");
        }
    };

    // ✅ Submit validation
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!user) {
            alert('Please log in to create a post.');
            return;
        }

        // Title validation
        if (!title.trim()) {
            alert("Title is required.");
            return;
        }
        if (title.length < 5 || title.length > 50) {
            alert("Title must be between 5 and 50 characters.");
            return;
        }

        // Description validation
        if (!description.trim()) {
            alert("Description is required.");
            return;
        }
        if (description.length < 10 || description.length > 200) {
            alert("Description must be between 10 and 200 characters.");
            return;
        }

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        for (const file of files) {
            formData.append('files', file);
        }
        formData.append('userId', user.id);

        try {
            await axios.post('http://localhost:8080/api/posts', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            alert('Post created successfully!');
            navigate('/home');
        } catch (error) {
            console.error('Error uploading post:', error);
            alert('Failed to create post.');
        }
    };

    return (
        <div
            style={{
                backgroundImage: "url('/background.png')",
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                minHeight: '100vh',
                width: '100vw',
                margin: 0,
                padding: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <div className="container">
                <Card className="add-post-card">
                    <Card.Body>
                        <Card.Title className="add-post-title">Create a New Post</Card.Title>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group controlId="title">
                                <Form.Label>Title:</Form.Label>
                                <FormControl
                                    type="text"
                                    value={title}
                                    onChange={handleTitleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group controlId="description">
                                <Form.Label>Description:</Form.Label>
                                <FormControl
                                    as="textarea"
                                    value={description}
                                    onChange={handleDescriptionChange}
                                    required
                                />
                                <small>{description.length}/200</small>
                            </Form.Group>
                            <Form.Group controlId="files">
                                <Form.Label>Upload Files:</Form.Label>
                                <FormControl
                                    type="file"
                                    accept="image/*, video/*"
                                    multiple
                                    onChange={handleFileChange}
                                />
                            </Form.Group>
                            <Button className="add-post-button" type="submit">
                                Submit Post
                            </Button>
                        </Form>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default AddPost;
