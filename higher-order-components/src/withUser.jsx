import React, { useState, useEffect } from "react";
import { Component } from "react";

export const withUser = (Component, userId) => {
    return props => {
        const [user, setUser] = useState(null)

        useEffect(() => {
            setUser({ id:userId, name:"Javier", age:123, hairColor:"black", hobbies:['climbing', 'food'] });
        }, []);

        if (!user) {
            return <p>Loading...</p>
        }

        return <Component {...props} user={user} />
    }
}
