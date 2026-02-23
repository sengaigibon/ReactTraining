import React, { useEffect, useState } from 'react';
import axios from 'axios'

export const ResourceLoader = function({ resourceUrl, resourceName, children }) {
    const [data, setData] = useState(null);

    useEffect(() => {
        (async () => {
            const response = await axios.get(resourceUrl);
            setData(response.data);
        })()
    }, []);

    return data && React.Children.map(children, child => {
        if (React.isValidElement(child)) {
            return React.cloneElement(child, { [resourceName]: data });
        }

        return child;
    })
}
