export const RegularList = ({
    items,
    resourceName,
    itemComponent: ItemComponent
}) => (
    <>
        {items.map((item, index) => {
            return <ItemComponent key={index} {...{[resourceName]: item}} />
        })}
    </>
);