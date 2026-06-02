import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ContactsPage from '../pages/ContactsPage.vue';
import contacts from '@/data/contacts.json';

describe('ContactsPage', () => {
  it('renders a heading', () => {
    const wrapper = mount(ContactsPage);
    expect(wrapper.find('#contacts-heading').text()).toBe('Контакты');
  });

  it('renders all contact rows', () => {
    const wrapper = mount(ContactsPage);
    expect(wrapper.findAll('.contact-row')).toHaveLength(4);
  });

  it('renders contact values from data', () => {
    const wrapper = mount(ContactsPage);
    const text = wrapper.text();
    expect(text).toContain(contacts.address);
    expect(text).toContain(contacts.phone);
    expect(text).toContain(contacts.email);
    expect(text).toContain(contacts.hours);
  });

  it('renders a map placeholder block', () => {
    const wrapper = mount(ContactsPage);
    const placeholder = wrapper.find('.map-placeholder');
    expect(placeholder.exists()).toBe(true);
    expect(placeholder.attributes('aria-label')).toBe(contacts.mapLabel);
    expect(placeholder.text()).toContain(contacts.mapLabel);
  });
});
