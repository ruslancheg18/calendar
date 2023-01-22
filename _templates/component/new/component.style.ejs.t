---
to: "<%= isCreateStyles ? `src/${h.inflection.camelize(folder, true)}/${h.inflection.camelize(name)}/${h.inflection.camelize(name)}.module.scss` : null %>"
force: true
---
<%- "@import \"~@websites/landings/ws-styles/variables\";" %>
<%- "@import \"src/scss/mixins\";" %>

.<%= h.inflection.camelize(name) %> {
    
}