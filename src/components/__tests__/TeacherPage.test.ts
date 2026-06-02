import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TeacherPage from '../pages/TeacherPage.vue';
import teachers from '@/data/teachers.json';

describe('TeacherPage', () => {
  it('renders a heading', () => {
    const wrapper = mount(TeacherPage);
    expect(wrapper.find('#teachers-heading').text()).toBe('Педагоги');
  });

  it('renders one card per teacher entry', () => {
    const wrapper = mount(TeacherPage);
    expect(wrapper.findAll('.item-card')).toHaveLength(teachers.length);
  });

  it('passes the teacher name through to the card title', () => {
    const wrapper = mount(TeacherPage);
    const firstTitle = wrapper.find('.item-title').text();
    expect(firstTitle).toBe(teachers[0]?.title);
  });
});
