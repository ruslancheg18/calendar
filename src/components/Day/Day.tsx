import { FC, PropsWithChildren } from 'react';

const Day: FC<PropsWithChildren & { isLeft?: boolean }> = ({ children, isLeft = false }) => {
    return (
        <div className={`absolute -bottom-2 ${isLeft ? '-left-0.5' : '-right-0.5'}`}>
            <div className="text-8xl text-zinc-900 font-black tracking-tighter">{children}</div>
        </div>
    );
};

export default Day;
