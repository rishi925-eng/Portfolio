const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Get all contacts (for admin purposes)
router.get('/', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new contact
router.post('/', async (req, res) => {
    const contact = new Contact({
        name: req.body.name,
        email: req.body.email,
        subject: req.body.subject,
        message: req.body.message
    });

    try {
        const newContact = await contact.save();
        res.status(201).json({
            message: 'Message sent successfully!',
            contact: newContact
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update contact status
router.patch('/:id', async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (contact == null) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        if (req.body.status != null) {
            contact.status = req.body.status;
        }

        const updatedContact = await contact.save();
        res.json(updatedContact);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a contact
router.delete('/:id', async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (contact == null) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        await contact.deleteOne();
        res.json({ message: 'Contact deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
