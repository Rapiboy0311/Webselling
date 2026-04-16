app.post("/api/create-intent", async (req, res) => {

    const { product_id } = req.body;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [product_id], async (err, results) => {

        if (err || results.length === 0) {
            return res.status(400).json({ error: "Product not found" });
        }

        const product = results[0];

        try {

            const response = await axios.post(
                "https://api.paymongo.com/v1/payment_intents",
                {
                    data: {
                        attributes: {
                            amount: product.price * 100,
                            payment_method_allowed: ["gcash"],
                            currency: "PHP",
                            capture_type: "automatic"
                        }
                    }
                },
                {
                    headers: {
                        Authorization: "Basic " + Buffer.from("YOUR_SECRET_KEY:").toString("base64"),
                        "Content-Type": "application/json"
                    }
                }
            );

            res.json(response.data);

        } catch (error) {
            console.error(error.response?.data || error.message);
            res.status(500).json({ error: "Failed to create intent" });
        }

    });

});
