import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SiteNav from '../SiteNav.vue';

describe('SiteNav', () => {
  it('renders three tabs', () => {
    const wrapper = mount(SiteNav);
    const buttons = wrapper.findAll('.tab-button');
    expect(buttons).toHaveLength(3);
    expect(buttons.map(b => b.text())).toEqual(['Главная', 'Педагог', 'Контакты']);
  });

  it('shows the home tab by default', () => {
    const wrapper = mount(SiteNav);
    expect(wrapper.findAll('.tab-button')[0]?.classes()).toContain('active');
    expect(wrapper.find('h1').text()).toContain('Школа танцев');
  });

  it('switches to the teacher tab on click', async () => {
    const wrapper = mount(SiteNav);
    await wrapper.findAll('.tab-button')[1]?.trigger('click');

    expect(wrapper.findAll('.tab-button')[1]?.classes()).toContain('active');
    expect(wrapper.find('#teachers-heading').exists()).toBe(true);
    expect(wrapper.find('h1').exists()).toBe(false);
  });

  it('switches to the contacts tab on click', async () => {
    const wrapper = mount(SiteNav);
    await wrapper.findAll('.tab-button')[2]?.trigger('click');

    expect(wrapper.findAll('.tab-button')[2]?.classes()).toContain('active');
    expect(wrapper.find('#contacts-heading').exists()).toBe(true);
  });
});
