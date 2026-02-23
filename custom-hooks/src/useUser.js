import { useState, useEffect } from "react";

export const useUser = (userId) => {
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadedUser = {
            id: userId,
            name: 'Brenda Smith',
            age: 33,
            hairColor: 'black',
            hobbies: ['golf', 'mathematics'],
        };

        setUser(loadedUser);
        setIsLoading(false);
    }, []);

    return { isLoading, user };
}