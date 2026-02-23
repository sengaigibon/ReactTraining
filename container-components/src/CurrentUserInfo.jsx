import React, { useEffect, useState } from 'react';
import axios from 'axios'
import { UserInfo } from './UserInfo';

export const CurrentUserInfo = function() {
    const [user, setUser] = useState([]);

    useEffect(() => {
        (async () => {
            const response = await axios.get('/api/current-user');
            setUser(response.data);
        })()
    }, []);


    return (
        user && <UserInfo user={user} />
    );
}
