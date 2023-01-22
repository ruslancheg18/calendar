---
to: src/<%= h.inflection.camelize(folder, true)  %>/<%= h.inflection.camelize(name)  %>/index.ts
force: true
---
export { default } from './<%= h.inflection.camelize(name); %>';
