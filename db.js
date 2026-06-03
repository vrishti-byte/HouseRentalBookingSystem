const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const cors = require('cors');



const app = express();

app.use(cors());
app.use(bodyParser.json());


// ✅ Database Connection
const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "vrishti@2005",
  database: "househostelandexpensetracker"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// -------------------- USER LOGIN --------------------
app.post("/users", (req, res) => {
  const { username, password } = req.body;
  db.query("INSERT INTO user_login (username, password) VALUES (?,?)",
    [username, password], (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, username });
    });
});

app.get("/users", (req, res) => {
  db.query("SELECT * FROM user_login", (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

app.put("/users/:id", (req, res) => {
  const { username, password } = req.body;
  db.query("UPDATE user_login SET username=?, password=? WHERE user_id=?",
    [username, password, req.params.id], (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "User updated" });
    });
});

app.delete("/users/:id", (req, res) => {
  db.query("DELETE FROM user_login WHERE user_id=?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "User deleted" });
  });
});



// -------------------- USER LOGIN VERIFICATION --------------------
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // --- Basic validation ---
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  console.log("Received login request:", { username, password });

  // --- Query the database ---
  const query = "SELECT * FROM user_login WHERE username = ? AND password = ?";
  db.query(query, [username, password], (err, results) => {
    if (err) {
      console.error("MySQL Error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    console.log("Query results:", results);

    if (results.length === 0) {
      // No matching user
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // Successful login
    const user = results[0];

    res.status(200).json({
      message: "Login successful",
      user: {
        user_id: user.user_id,
        username: user.username
        // You can add more fields here if needed
      }
    });
  });
});




// -------------------- CREATE ACCOUNT CRUD --------------------

// CREATE - Add new account (user_id is auto-increment)
app.post("/accounts", (req, res) => {
  const { fullname, email, username, password } = req.body;

  if (!fullname || !email || !username || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = `
    INSERT INTO createaccount (fullname, email, username, password)
    VALUES (?, ?, ?, ?)
  `;

  db.query(query, [fullname, email, username, password], (err, result) => {
    if (err) {
      console.error("DB Error:", err);

      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Duplicate email or username!" });
      }

      return res.status(500).json({ message: "Database error occurred" });
    }

    res.json({ message: "Account created successfully", user_id: result.insertId });
  });
});

// READ - Fetch all accounts
app.get("/accounts", (req, res) => {
  db.query("SELECT * FROM createaccount", (err, rows) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    res.json(rows);
  });
});

// READ - Fetch single account by user_id
app.get("/accounts/:id", (req, res) => {
  const userId = req.params.id;

  db.query("SELECT * FROM createaccount WHERE user_id = ?", [userId], (err, rows) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }

    if (rows.length === 0) {
      return res.status(404).json({ message: "Account not found" });
    }

    res.json(rows[0]);
  });
});

// UPDATE - Modify account details
app.put("/accounts/:id", (req, res) => {
  const userId = req.params.id;
  const { fullname, email, username, password } = req.body;

  if (!fullname || !email || !username || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = `
    UPDATE createaccount
    SET fullname = ?, email = ?, username = ?, password = ?
    WHERE user_id = ?
  `;

  db.query(query, [fullname, email, username, password, userId], (err, result) => {
    if (err) {
      console.error("DB Error:", err);

      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Duplicate email or username!" });
      }

      return res.status(500).json({ message: "Database error occurred" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Account not found" });
    }

    res.json({ message: "Account updated successfully" });
  });
});

// DELETE - Remove account
app.delete("/accounts/:id", (req, res) => {
  const userId = req.params.id;

  db.query("DELETE FROM createaccount WHERE user_id = ?", [userId], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Account not found" });
    }

    res.json({ message: "Account deleted successfully" });
  });
});



// -------------------- LOCATIONS --------------------

// CREATE LOCATION
app.post("/location/location", (req, res) => {
  const { state, city, area } = req.body;
  if (!state?.trim() || !city?.trim() || !area?.trim()) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = "INSERT INTO locations (state, city, area) VALUES (?,?,?)";
  db.query(query, [state, city, area], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    // Return full Location object for Angular service
    res.json({ location_id: result.insertId, state, city, area });
  });
});

// GET ALL LOCATIONS
app.get("/location/location", (req, res) => {
  db.query("SELECT * FROM locations", (err, rows) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    res.json(rows);
  });
});

// UPDATE LOCATION
app.put("/location/location/:id", (req, res) => {
  const { state, city, area } = req.body;
  if (!state?.trim() || !city?.trim() || !area?.trim()) {
    return res.status(400).json({ message: "All fields are required" });
  }

  db.query(
    "UPDATE locations SET state=?, city=?, area=? WHERE location_id=?",
    [state, city, area, req.params.id],
    (err) => {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({ message: "Database error occurred" });
      }
      // Return updated location for Angular service
      res.json({ location_id: parseInt(req.params.id), state, city, area });
    }
  );
});

// DELETE LOCATION
app.delete("/location/location/:id", (req, res) => {
  db.query(
    "DELETE FROM locations WHERE location_id=?",
    [req.params.id],
    (err) => {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({ message: "Database error occurred" });
      }
      res.json({ message: "Location deleted" });
    }
  );
});


//--------houses----------//

// CREATE HOUSE
app.post('/search/houses', (req, res) => {
  const { user_id, location_id, name, state, city, area, price, image, capacity, rental_facilities, lifestyle, amenities } = req.body;

  const query = `INSERT INTO house 
    (user_id, location_id, name, state, city, area, price, image, capacity, rental_facilities, lifestyle, amenities)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(query, [user_id, location_id, name, state, city, area, price, image, capacity, rental_facilities, lifestyle, amenities], 
    (err, result) => {
      if(err) return res.status(500).send(err);
      res.json({ message: "House created", id: result.insertId });
    }
  );
});

// READ HOUSES WITH FILTERS
app.get('/search/houses', (req, res) => {
  const { state, city, area, search, capacity, amenities, lifestyle } = req.query;

  let query = 'SELECT * FROM house WHERE 1=1';
  const params = [];

  if (state) {
    query += ' AND state = ?';
    params.push(state);
  }

  if (city) {
    query += ' AND city = ?';
    params.push(city);
  }

  if (area) {
    query += ' AND area = ?';
    params.push(area);
  }

  if (search) {
    query += ' AND name LIKE ?';
    params.push(`%${search}%`);
  }

  if (capacity) {
    query += ' AND capacity = ?';
    params.push(capacity);
  }

  if (amenities) {
    amenities.split(',').forEach(a => {
      query += ' AND FIND_IN_SET(?, amenities)';
      params.push(a);
    });
  }

  if (lifestyle) {
    lifestyle.split(',').forEach(l => {
      query += ' AND FIND_IN_SET(?, lifestyle)';
      params.push(l);
    });
  }

  db.query(query, params, (err, rows) => {
    if (err) {
      console.error('DB Error:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(rows);
  });
});

// UPDATE HOUSE
app.put('/search/houses/:id', (req, res) => {
  const id = req.params.id;
  const { price, rental_facilities, lifestyle, amenities } = req.body;

  db.query('UPDATE house SET price=?, rental_facilities=?, lifestyle=?, amenities=? WHERE house_id=?',
    [price, rental_facilities, lifestyle, amenities, id], 
    (err) => {
      if(err) return res.status(500).send(err);
      res.json({ message: "House updated" });
    }
  );
});

// DELETE HOUSE
app.delete('/search/houses/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM house WHERE house_id=?', [id], (err) => {
    if(err) return res.status(500).send(err);
    res.json({ message: "House deleted" });
  });
});

//------------------HOUSE DETAILS------------------------

// ----------------- READ -----------------

// Get all house details
app.get('/houses/house-details', (req, res) => {
    db.query('SELECT * FROM house_details', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Get house details by ID
app.get('/houses/house-details/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM house_details WHERE details_id = ?', [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result[0]);
    });
});

// ----------------- UPDATE -----------------
app.put('/houses/house-details/:id', (req, res) => {
    const id = req.params.id;
    const { name, state, city, area, image, price, capacity, rental_facilities, lifestyle, amenities } = req.body;

    const query = `UPDATE house_details 
        SET name=?, state=?, city=?, area=?, image=?, price=?, capacity=?, rental_facilities=?, lifestyle=?, amenities=? 
        WHERE details_id=?`;

    db.query(query, [name, state, city, area, image, price, capacity, rental_facilities, lifestyle, amenities, id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'House details updated' });
    });
});

// ----------------- DELETE -----------------
app.delete('/houses/house-details/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM house_details WHERE details_id=?', [id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'House details deleted' });
    });
});

// -------------------- PAYMENTS --------------------

// CREATE a new payment
app.post('/payment/payments', (req, res) => {
  const { user_id, card_number, expiry_date, cvv, payment_method, amount } = req.body;

  if (!user_id || !card_number || !expiry_date || !cvv || !payment_method || !amount) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = `
    INSERT INTO payments 
    (user_id, card_number, expiry_date, cvv, payment_method, amount)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [user_id, card_number, expiry_date, cvv, payment_method, amount], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    res.json({ message: "Payment record created successfully", payment_id: result.insertId });
  });
});


// READ all payments
app.get('/payment/payments', (req, res) => {
  db.query('SELECT * FROM payments', (err, rows) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    res.json(rows);
  });
});


// READ payment by ID
app.get('/payment/payments/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM payments WHERE payment_id = ?', [id], (err, rows) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    if (rows.length === 0) return res.status(404).json({ message: "Payment not found" });
    res.json(rows[0]);
  });
});


// UPDATE payment by ID
app.put('/payment/payments/:id', (req, res) => {
  const { id } = req.params;
  const { card_number, expiry_date, cvv, payment_method, amount } = req.body;

  if (!card_number || !expiry_date || !cvv || !payment_method || !amount) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = `
    UPDATE payments 
    SET card_number=?, expiry_date=?, cvv=?, payment_method=?, amount=? 
    WHERE payment_id=?
  `;

  db.query(query, [card_number, expiry_date, cvv, payment_method, amount, id], (err) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    res.json({ message: "Payment record updated successfully" });
  });
});


// DELETE payment by ID
app.delete('/payment/payments/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM payments WHERE payment_id = ?', [id], (err) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }
    res.json({ message: "Payment record deleted successfully" });
  });
});

//---------HOSTEL-LOCATIONS--------------------


// ✅ CREATE
app.post("/hostel_location", (req, res) => {
  const { state, city, area } = req.body;
  const sql = "INSERT INTO hostel_location (state, city, area) VALUES (?, ?, ?)";
  db.query(sql, [state, city, area], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Hostel location added successfully" });
  });
});

// ✅ READ - All
app.get("/hostel_location", (req, res) => {
  const sql = "SELECT * FROM hostel_location";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ✅ READ - States
app.get("/hostel_location/states", (req, res) => {
  const sql = "SELECT DISTINCT state FROM hostel_location";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results.map(r => r.state));
  });
});

// ✅ READ - Cities by State
app.get("/hostel_location/cities/:state", (req, res) => {
  const { state } = req.params;
  const sql = "SELECT DISTINCT city FROM hostel_location WHERE state = ?";
  db.query(sql, [state], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results.map(r => r.city));
  });
});

// ✅ READ - Areas by City
app.get("/hostel_location/areas/:city", (req, res) => {
  const { city } = req.params;
  const sql = "SELECT DISTINCT area FROM hostel_location WHERE city = ?";
  db.query(sql, [city], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results.map(r => r.area));
  });
});

// ✅ UPDATE
app.put("/hostel_location/:id", (req, res) => {
  const { id } = req.params;
  const { state, city, area } = req.body;
  const sql = "UPDATE hostel_location SET state = ?, city = ?, area = ? WHERE hostel_location_id = ?";
  db.query(sql, [state, city, area, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Hostel location updated successfully" });
  });
});

// ✅ DELETE
app.delete("/hostel_location/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM hostel_location WHERE hostel_location_id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Hostel location deleted successfully" });
  });
});

//------------------HOSTEL OPTIONS  ---------------------------------

// ✅ CREATE - Add new hostel
app.post("/hostels", (req, res) => {
  const {
    user_id,
    hostel_location_id,
    name,
    state,
    city,
    area,
    price,
    capacity,
    lifestyle,
    rental_facilities,
    amenities,
    images,
    tags
  } = req.body;

  const sql = `
    INSERT INTO hostels (
      user_id, hostel_location_id, name, state, city, area, price, capacity,
      lifestyle, rental_facilities, amenities, images, tags
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      user_id,
      hostel_location_id,
      name,
      state,
      city,
      area,
      price,
      capacity,
      lifestyle,
      rental_facilities,
      amenities,
      images,
      tags,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Hostel added successfully", hostel_id: result.insertId });
    }
  );
});


// ✅ READ - All hostels
app.get("/hostels", (req, res) => {
  const sql = "SELECT * FROM hostels";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


// ✅ READ - Single hostel by ID
app.get("/hostels/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM hostels WHERE hostel_id = ?";
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0)
      return res.status(404).json({ message: "Hostel not found" });
    res.json(results[0]);
  });
});


// ✅ READ - Filter by City or Area (optional query)
app.get("/hostels/filter", (req, res) => {
  const { state, city, area, price } = req.query;
  let sql = "SELECT * FROM hostels WHERE 1=1";
  const params = [];

  if (state) {
    sql += " AND state = ?";
    params.push(state);
  }
  if (city) {
    sql += " AND city = ?";
    params.push(city);
  }
  if (area) {
    sql += " AND area = ?";
    params.push(area);
  }
  if (price) {
    sql += " AND price <= ?";
    params.push(price);
  }

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


// ✅ UPDATE - Update hostel details
app.put("/hostels/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    state,
    city,
    area,
    price,
    capacity,
    lifestyle,
    rental_facilities,
    amenities,
    images,
    tags,
  } = req.body;

  const sql = `
    UPDATE hostels SET
      name = ?, state = ?, city = ?, area = ?, price = ?, capacity = ?,
      lifestyle = ?, rental_facilities = ?, amenities = ?, images = ?, tags = ?
    WHERE hostel_id = ?
  `;

  db.query(
    sql,
    [
      name,
      state,
      city,
      area,
      price,
      capacity,
      lifestyle,
      rental_facilities,
      amenities,
      images,
      tags,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Hostel updated successfully" });
    }
  );
});


// ✅ DELETE - Remove hostel
app.delete("/hostels/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM hostels WHERE hostel_id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Hostel deleted successfully" });
  });
});

// -------------------- HOSTEL DETAIL CRUD --------------------
app.post("/hostel-details", (req, res) => {
  const {
    user_id,
    hostel_id,
    name,
    state,
    city,
    area,
    images,
    price,
    capacity,
    rental_facilities,
    lifestyle,
    amenities
  } = req.body;

  if (!user_id || !hostel_id || !name || !state || !city || !area) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const query = `INSERT INTO hostel_details
    (user_id, hostel_id, name, state, city, area, images, price, capacity, rental_facilities, lifestyle, amenities)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    query,
    [user_id, hostel_id, name, state, city, area, images, price, capacity, rental_facilities, lifestyle, amenities],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(201).json({ message: "Hostel detail created", details_id: result.insertId });
    }
  );
});

// -------------------- GET ALL HOSTEL DETAILS --------------------
app.get("/hostel-details", (req, res) => {
  const query = "SELECT * FROM hostel_details";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(200).json(results);
  });
});

// -------------------- GET HOSTEL DETAIL BY ID --------------------
app.get("/hostel-details/:id", (req, res) => {
  const { id } = req.params;
  const query = "SELECT * FROM hostel_details WHERE details_id = ?";
  db.query(query, [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.length === 0) return res.status(404).json({ message: "Hostel not found" });
    res.status(200).json(results[0]);
  });
});


// -------------------- UPDATE HOSTEL DETAIL --------------------
app.put("/hostel-details/:id", (req, res) => {
  const { id } = req.params;
  const {
    user_id,
    hostel_id,
    name,
    state,
    city,
    area,
    images,
    price,
    capacity,
    rental_facilities,
    lifestyle,
    amenities
  } = req.body;

  const query = `UPDATE hostel_details SET
    user_id=?, hostel_id=?, name=?, state=?, city=?, area=?, images=?, price=?, capacity=?, rental_facilities=?, lifestyle=?, amenities=?
    WHERE details_id=?`;

  db.query(
    query,
    [user_id, hostel_id, name, state, city, area, images, price, capacity, rental_facilities, lifestyle, amenities, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(200).json({ message: "Hostel detail updated", affectedRows: result.affectedRows });
    }
  );
});

// -------------------- DELETE HOSTEL DETAIL --------------------
app.delete("/hostel-details/:id", (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM hostel_details WHERE details_id=?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(200).json({ message: "Hostel detail deleted", affectedRows: result.affectedRows });
  });
});
// ----------------HOSTEL PAYMENT---------------------
// --- CREATE a new hostel payment ---
app.post('/hostel-payment', (req, res) => {
  const { user_id, card_number, expiry_date, cvv, payment_method, amount } = req.body;
  if (!user_id || !card_number || !expiry_date || !cvv || !payment_method || !amount) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const query = `INSERT INTO hostel_payment (user_id, card_number, expiry_date, cvv, payment_method, amount) VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(query, [user_id, card_number, expiry_date, cvv, payment_method, amount], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.json({ message: "Hostel payment created successfully", hostel_payment_id: result.insertId });
  });
});

// --- READ all hostel payments ---
app.get('/hostel-payment', (req, res) => {
  db.query('SELECT * FROM hostel_payment', (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.json(rows);
  });
});

// --- READ hostel payment by ID ---
app.get('/hostel-payment/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM hostel_payment WHERE hostel_payment_id = ?', [id], (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (rows.length === 0) return res.status(404).json({ message: "Hostel payment not found" });
    res.json(rows[0]);
  });
});

// --- UPDATE hostel payment by ID ---
app.put('/hostel-payment/:id', (req, res) => {
  const { id } = req.params;
  const { card_number, expiry_date, cvv, payment_method, amount } = req.body;
  if (!card_number || !expiry_date || !cvv || !payment_method || !amount) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const query = `UPDATE hostel_payment SET card_number=?, expiry_date=?, cvv=?, payment_method=?, amount=? WHERE hostel_payment_id=?`;
  db.query(query, [card_number, expiry_date, cvv, payment_method, amount, id], (err) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.json({ message: "Hostel payment updated successfully" });
  });
});

// --- DELETE hostel payment by ID ---
app.delete('/hostel-payment/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM hostel_payment WHERE hostel_payment_id = ?', [id], (err) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.json({ message: "Hostel payment deleted successfully" });
  });
});


// -------------------- START SERVER --------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
