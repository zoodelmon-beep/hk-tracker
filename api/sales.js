export default async function handler(req, res) {
    const response = await fetch(
        "https://kms.kmstation.net/prodInfo?prodId=3961"
    );

    const data = await response.json();

    const result = {};

    data.skuList.forEach(sku => {
        if (sku.skuName.includes("前2000张")) {
            const member = sku.properties.split("成员:")[1];
            const sold = 333 - sku.stocks;
            result[member] = sold;
        }
    });

    res.status(200).json(result);
}
