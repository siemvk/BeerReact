import React from "react";
import { NavRail, NavProps } from "../Navs/NavRail/NavRail";

export interface AutoNavRailProps extends React.HTMLAttributes<HTMLElement> {
    navConfig: NavProps;
}

export const AutoNavRail = ({ navConfig, children }: AutoNavRailProps) => {
    const isLeftOrOther = navConfig.position !== "right";

    return (
        <>
            {isLeftOrOther && <NavRail {...navConfig} />}
            {children}
            {!isLeftOrOther && <NavRail {...navConfig} />}
        </>
    );
};

export default AutoNavRail;
