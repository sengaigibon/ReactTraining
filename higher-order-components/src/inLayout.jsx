import { Component } from "react";

export const inLayout = Component => props => {
    return (
        <div className="section">
            <div className="align-center">
                <div className="wrapped">
                    <Component {...props} />
                </div>
            </div>
        </div>
    );
}