import sys
import pandas as pd
import mysql.connector
import os
import math

try:
    file_path = sys.argv[1]

    if not os.path.exists(file_path):
        print("ERROR: File not found:", file_path)
        sys.exit(1)

    # Read Excel
    df = pd.read_excel(file_path)

    # Normalize headers
    df.columns = df.columns.str.strip().str.lower()

    print("COLUMNS FOUND:", df.columns.tolist())

    required = {'name', 'price', 'description', 'image', 'demo_link', 'download_link'}
    if not required.issubset(df.columns):
        print("ERROR: Missing required columns:", required)
        sys.exit(1)

    conn = mysql.connector.connect(
        host="127.0.0.1",
        user="Capstone2",
        password="Capstone2024",
        database="business_site"
    )

    cursor = conn.cursor()

    sql = """
    INSERT INTO products 
    (name, price, description, image, demo_link, download_link)
    VALUES (%s, %s, %s, %s, %s, %s)
    """

    inserted = 0

    for _, row in df.iterrows():
        name = str(row['name']).strip()

        if not name:
            continue

        price = row['price']
        description = str(row['description']).strip()
        image = str(row['image']).strip()
        demo_link = str(row['demo_link']).strip()
        download_link = str(row['download_link']).strip()

        # Skip invalid price
        if price is None:
            continue
        if isinstance(price, float) and math.isnan(price):
            continue

        cursor.execute(sql, (
            name,
            float(price),
            description,
            image,
            demo_link,
            download_link
        ))

        inserted += 1

    conn.commit()
    cursor.close()
    conn.close()

    print(f"IMPORT SUCCESS: {inserted} rows inserted")

except Exception as e:
    print("PYTHON ERROR:", str(e))
    sys.exit(1)
