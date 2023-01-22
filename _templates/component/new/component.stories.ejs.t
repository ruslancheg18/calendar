---
to: "<%= isCreateStory ? `src/${h.inflection.camelize(folder, true)}/${h.inflection.camelize(name)}/${h.inflection.camelize(name)}.stories.tsx` : null %>"
force: true
---

// <%= h.inflection.camelize(name) %>.stories.js
import { ComponentStory, ComponentMeta } from '@storybook/react';

import <%= h.inflection.camelize(name) %> from './<%= h.inflection.camelize(name) %>';

export default {
    title: 'Компоненты/<%= h.inflection.camelize(name) %>',
    component: <%= h.inflection.camelize(name) %>,
} as ComponentMeta<typeof <%= h.inflection.camelize(name) %>>;

const Template: ComponentStory<typeof <%= h.inflection.camelize(name) %>> = args => <<%= h.inflection.camelize(name) %> {...args} />;

export const <%= h.inflection.camelize(name) %>Story = Template.bind({});
<%= h.inflection.camelize(name) %>Story.args = {};

<%= h.inflection.camelize(name) %>Story.storyName = 'Новый компонент';
