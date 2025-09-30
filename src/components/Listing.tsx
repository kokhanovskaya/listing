export interface item {
  listing_id: number | string;
  url?: string;
  MainImage?: { url_570xN: string } | null;
  title?: string;
  price?: number | string;
  quantity?: number;
  currency_code?: string;
}

interface ListingProps {
  items?: item[];
}

const Listing: React.FC<ListingProps> = ({ items }) => {
  if (!items || !items.length) return null;

  return (
    <div className="item-list">
      {items.map((item) => {
        const {
          listing_id,
          url = "#",
          MainImage,
          title = "No title",
          price = 0,
          quantity = 0,
          currency_code = "",
        } = item || {};

        const shortTitle = title.length > 50 ? title.slice(0, 50) + "…" : title;

        let correctPrice;
        if (currency_code === "USD") correctPrice = `$${price}`;
        else if (currency_code === "EUR") correctPrice = `€${price}`;
        else correctPrice = `${price} ${currency_code}`;

        let levelClass = "level-high";
        if (quantity <= 10) levelClass = "level-low";
        else if (quantity <= 20) levelClass = "level-medium";

        return (
          <div className="item" key={listing_id}>
            <div className="item-image">
              <a href={url}>
                <img src={MainImage?.url_570xN || ""} alt={shortTitle} />
              </a>
            </div>
            <div className="item-details">
              <p className="item-title">{shortTitle}</p>
              <p className="item-price">{correctPrice}</p>
              <p className={`item-quantity ${levelClass}`}>{quantity} left</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default Listing;
