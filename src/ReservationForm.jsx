import React, { useState } from 'react';
import { Calendar, User, Mail, Phone, Sparkles } from 'lucide-react';
import './ReservationForm.css';

export default function ReservationForm({selectedDate}) {
      const [errors, setErrors] = useState({});
      const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        motif: '',
        time: "14:30"
      });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
          setErrors(prev => ({ ...prev, [name]: '' }));
        }
      };
    const validateForm = () => {
        const newErrors = {};

        if (!formData.nom || formData.nom.length < 2 || formData.nom.length > 50) {
          newErrors.nom = 'Le nom doit contenir entre 2 et 50 caractères';
        }

        if (!formData.prenom || formData.prenom.length < 2 || formData.prenom.length > 50) {
          newErrors.prenom = 'Le prénom doit contenir entre 2 et 50 caractères';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
          newErrors.email = "L'email doit être valide";
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!formData.telephone || !phoneRegex.test(formData.telephone)) {
          newErrors.telephone = 'Le téléphone doit contenir 10 chiffres';
        }

        if (!formData.motif || formData.motif.length < 5 || formData.motif.length > 500) {
          newErrors.motif = 'Le motif doit contenir entre 5 et 500 caractères';
        }

        if (!formData.time) {
          newErrors.time = "L'heure est obligatoire";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    const appointmentData = {
      nom: formData.nom,
      prenom: formData.prenom,
      email: formData.email,
      telephone: formData.telephone,
      motif: formData.motif,
      date: selectedDate.toISOString().split('T')[0],
      time: formData.time
    };

    try {
      const response = await fetch('http://localhost:8080/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData)
      });

      if (response.ok) {
        setFormData({ nom: '', prenom: '', email: '', telephone: '', motif: '', time: '' });;
      } else {
        const errorData = await response.json();
        alert('Erreur lors de la réservation: ' + (errorData.message || 'Erreur inconnue'));
      }
    } catch (error) {
      alert('Erreur de connexion au serveur');
      console.error('Error:', error);
    }
  };

    return (
        <form className="res-form" action = {handleSubmit} >
          <h2 className="section-title">
            <User className="icon-pink" /> Vos informations
          </h2>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nom">Nom *</label>
              <input type="text" id="nom" name="nom" value={formData.nom} onChange={handleInputChange} placeholder="Votre nom" requiered/>
              {errors.nom && <span className="error-text">{errors.nom}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="prenom">Prénom *</label>
              <input type="text" id="prenom" name="prenom" value={formData.prenom} onChange={handleInputChange}placeholder="Votre prénom" />
              {errors.prenom && <span className="error-text">{errors.prenom} </span>}
            </div>

          </div>

          <div className="form-group">
            <label htmlFor="email">
              <Mail size={16}  /> Email *
            </label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange}placeholder="exemple@mail.com" />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="tel">
              <Phone size={16} /> Téléphone *
            </label>
            <input type="tel" id="tel" name="telephone" value={formData.telephone} onChange={handleInputChange}placeholder="06 00 00 00 00"/>
            {errors.telephone && <span className="error-text">{errors.telephone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="prestation">Prestation souhaitée *</label>
            <textarea
              id="prestation"
              name="motif"
              value={formData.motif} onChange={handleInputChange}
              placeholder="Ex: Soin du visage, manucure..."
              required
            ></textarea>
            {errors.motif && <span className="error-text">{errors.motif}</span>}
          </div>

          <button type="submit" value = "submit" className="btn-submit">
            <Sparkles size={18} /> Confirmer mon rendez-vous
          </button>
        </form>
  );
}