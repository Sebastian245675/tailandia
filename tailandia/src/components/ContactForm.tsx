import React, { useState } from 'react';
import { toast } from 'sonner';
import { Send, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useTranslations } from '../hooks/useTranslations';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  rodo: boolean;
}

const ContactForm = () => {
  const t = useTranslations();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    rodo: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error(t.formErrorRequired);
      return;
    }

    if (!formData.rodo) {
      toast.error(t.formErrorRodo);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error(t.formErrorEmail);
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to contact_messages
      const { error: messageError } = await supabase
        .from('contact_messages')
        .insert([{
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          status: 'new'
        }]);
      
      if (messageError) throw messageError;

      // Check if contact already exists in leads
      const { data: existingLead } = await supabase
        .from('leads')
        .select('id, email')
        .eq('email', formData.email)
        .single();

      // Only create new lead if it doesn't exist
      if (!existingLead) {
        const { error: leadError } = await supabase
          .from('leads')
          .insert([{
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            source: 'contact_form',
            status: 'new',
            priority: 'medium'
          }]);
        
        if (leadError) {
          console.warn('Error saving lead:', leadError);
          // No lanzar error, continuar aunque falle el lead
        }
      } else {
        // Update existing lead with new message if needed
        const { error: updateError } = await supabase
          .from('leads')
          .update({
            name: formData.name,
            phone: formData.phone,
            message: formData.message,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingLead.id);
        
        if (updateError) {
          console.warn('Error updating lead:', updateError);
        }
      }
      
      toast.success(t.formSuccessMessage);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        rodo: false,
      });
    } catch (error) {
      console.error('Error saving contact message:', error);
      toast.error(t.formErrorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="relative">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            {t.formNameLabel}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              placeholder={t.formNamePlaceholder}
              required
            />
          </div>
        </div>

        <div className="relative">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            {t.formEmailLabel}
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              placeholder={t.formEmailPlaceholder}
              required
            />
          </div>
        </div>
      </div>

      <div className="relative">
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
          {t.formPhoneLabel}
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
            placeholder={t.formPhonePlaceholder}
            required
          />
        </div>
      </div>

      <div className="relative">
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          {t.formMessageLabel}
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors resize-none"
            placeholder={t.formMessagePlaceholder}
            required
          />
        </div>
      </div>

      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          id="rodo"
          name="rodo"
          checked={formData.rodo}
          onChange={handleInputChange}
          className="mt-1 h-4 w-4 text-amber-500 bg-gray-50 border-gray-300 rounded focus:ring-amber-500"
          required
        />
        <label htmlFor="rodo" className="text-sm text-gray-600">
          {t.formRodoLabel}
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center px-8 py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:transform-none"
      >
        {isSubmitting ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
            {t.formSubmitting}
          </>
        ) : (
          <>
            <Send className="mr-2 h-5 w-5" />
            {t.formSubmitButton}
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;