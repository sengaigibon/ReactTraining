const isObject = x => typeof x === 'object' && x !== null;

export const RecursiveComponent = ({ data }) => {

    if (isObject(data)) {
        const items = Object.entries(data);

        return (
            <>
                {
                    items.map(([key, item]) => (
                        <li>
                            {key}:
                            <ul>
                                <RecursiveComponent data={item} />
                            </ul>
                        </li>
                    ))
                }
            </>
        );
    }

    return <li>{data}</li>
}
