import { FC, PropsWithChildren } from 'react';

const Day: FC<PropsWithChildren & { isSmall?: boolean }> = ({ children, isSmall = false }) => {
    const textSize = isSmall ? 'text-7xl' : 'text-8xl';

    return <div className={`${textSize} text-zinc-900 font-black tracking-tighter`}>{children}</div>;
};

export default Day;
