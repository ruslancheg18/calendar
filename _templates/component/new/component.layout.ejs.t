---
to: src/<%= h.inflection.camelize(folder, true)  %>/<%= h.inflection.camelize(name)  %>/<%= h.inflection.camelize(name)  %>.tsx
force: true
---
<% if (isCreateStyles){ -%>
import classNames from 'classnames/bind';
<% } -%>
import { FC } from 'react';

<% if (isCreateStyles){ -%>
import styles from './<%= h.inflection.camelize(name) %>.module.scss';

const cn = classNames.bind(styles);
<% } -%>

const <%= h.inflection.camelize(name) %>: FC = () => {
    return (
        <div <%- isCreateStyles ? `className={cn(styles.${h.inflection.camelize(name)})}` : null %>>
            <div>Write code fos this component...</div>
        </div>
    );
};

export default <%= h.inflection.camelize(name) %>;
