import { useState } from "react";


export default function SearchedBar({
  item,
  setSelectedItem,
  getImageURL
}) {

    const [currentValue, setCurrentValue] = useState("");

  // Filter items based on search input
  const filterItems = item.filter((items) =>
    items.itemName
      .toLowerCase()
      .includes(currentValue.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search items..."
        value={currentValue}
        onChange={(e) => setCurrentValue(e.target.value)}
      />

      {filterItems.length > 0 ? (
        filterItems.map((items) => (
          <button
            key={items.upload_id}
            type="button"
            className="item-card"
            onClick={() => setSelectedItem(items)}
          >
            <div className="item-image">
              {items.image ? (
                <img
                  src={getImageURL(items.image)}
                  alt={items.itemName}
                />
              ) : (
                <span>No Image</span>
              )}
            </div>

            <div className="item-info">
              <h3>{items.itemName}</h3>
              <p>▦ {items.date}</p>
              <p>Type: {items.itemType}</p>
            </div>
          </button>
        ))
      ) : (
        <h1>No results found</h1>
      )}
    </>
  );
}
