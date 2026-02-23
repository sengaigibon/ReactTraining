import { useState, useEffect } from "react";

export const useCurrentUser = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadedUser = {
            id: '102',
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