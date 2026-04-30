import { useState, useEffect } from "react";

const STORAGE_KEY = "cruds_products_v2";

function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Cruds() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [taxes, setTaxes] = useState("");
  const [ads, setAds] = useState("");
  const [discount, setDiscount] = useState("");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [searchMode, setSearchMode] = useState(null);
  const [products, setProducts] = useState(loadProducts);
  const [updateId, setUpdateId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const total =
    (parseFloat(price) || 0) +
    (parseFloat(taxes) || 0) +
    (parseFloat(ads) || 0) -
    (parseFloat(discount) || 0);

  const totalActive = total > 0;

  function clearForm() {
    setTitle("");
    setPrice("");
    setTaxes("");
    setAds("");
    setDiscount("");
    setCategory("");
    setUpdateId(null);
  }

  function handleCreate() {
    if (!title.trim() || !category.trim()) return;
    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      price: parseFloat(price) || 0,
      taxes: parseFloat(taxes) || 0,
      ads: parseFloat(ads) || 0,
      discount: parseFloat(discount) || 0,
      total,
      category: category.trim(),
    };
    setProducts([...products, newProduct]);
    clearForm();
  }

  function handleUpdate() {
    if (!title.trim() || !category.trim() || updateId === null) return;
    setProducts(
      products.map((p) =>
        p.id === updateId
          ? {
              ...p,
              title: title.trim(),
              price: parseFloat(price) || 0,
              taxes: parseFloat(taxes) || 0,
              ads: parseFloat(ads) || 0,
              discount: parseFloat(discount) || 0,
              total,
              category: category.trim(),
            }
          : p,
      ),
    );
    clearForm();
  }

  function handleDelete(id) {
    setProducts(products.filter((p) => p.id !== id));
    if (updateId === id) clearForm();
  }

  function handleDeleteAll() {
    setProducts([]);
    clearForm();
  }

  function loadForUpdate(p) {
    setTitle(p.title);
    setPrice(String(p.price));
    setTaxes(String(p.taxes));
    setAds(String(p.ads));
    setDiscount(String(p.discount));
    setCategory(p.category);
    setUpdateId(p.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filtered = products.filter((p) => {
    if (!search.trim() || !searchMode) return true;
    const q = search.toLowerCase();
    if (searchMode === "title") return p.title.toLowerCase().includes(q);
    if (searchMode === "category") return p.category.toLowerCase().includes(q);
    return true;
  });

  return (
    <>
      <div style={{ textAlign: "center", margin: "1px 0" }}>
        <h1 style={{ color: "white", margin: "-5px 0" }}>CRUDS</h1>
        <h1 style={{ color: "white", fontSize: "20px" }}>
          PRODUCT MANAGMENT SYSTEM.
        </h1>
      </div>

      <div style={{ margin: "13px 0" }}>
        <label>
          <input
            style={{
              width: "80%",
              margin: "0 10% 0 10%",
              padding: "7px",
              fontSize: "20px",
              borderRadius: "5px",
              border: "1px solid #000000",
              backgroundColor: "#0c0c0c",
              color: "white",
            }}
            id="title"
            type="text"
            placeholder="Title...."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
      </div>

      <div style={{ display: "inline" }}>
        <label>
          <input
            style={{
              width: "15%",
              margin: "0 10% 0 10%",
              padding: "5px",
              fontSize: "20px",
              borderRadius: "5px",
              border: "1px solid #000000",
              backgroundColor: "#0c0c0c",
              color: "white",
            }}
            id="price"
            type="number"
            placeholder="Price...."
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        <label>
          <input
            style={{
              width: "15%",
              margin: "0 10% 0 -9%",
              padding: "5px",
              fontSize: "20px",
              borderRadius: "5px",
              border: "1px solid #000000",
              backgroundColor: "#0c0c0c",
              color: "white",
            }}
            id="taxes"
            type="number"
            placeholder="0"
            value={taxes}
            onChange={(e) => setTaxes(e.target.value)}
          />
        </label>
        <label>
          <input
            style={{
              width: "15%",
              margin: "0 10% 0 -9%",
              padding: "5px",
              fontSize: "20px",
              borderRadius: "5px",
              border: "1px solid #000000",
              backgroundColor: "#0c0c0c",
              color: "white",
            }}
            id="ads"
            type="number"
            placeholder="0"
            value={ads}
            onChange={(e) => setAds(e.target.value)}
          />
        </label>
        <label>
          <input
            style={{
              width: "15%",
              margin: "0 10% 0 -9%",
              padding: "5px",
              fontSize: "20px",
              borderRadius: "5px",
              border: "1px solid #000000",
              backgroundColor: "#0c0c0c",
              color: "white",
            }}
            id="discount"
            type="number"
            placeholder="0"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
          />
        </label>
        <h1
          style={{
            display: "inline",
            margin: "0 10% 0 -9%",
            fontSize: "20px",
            width: "30px",
            backgroundColor: totalActive ? "red" : "#ff0000",
            color: "white",
            padding: "5px 10px",
            borderRadius: "5px",
          }}
        >
          {totalActive ? total : "Total"}
        </h1>
      </div>

      <div>
        <label>
          <input
            style={{
              width: "80%",
              marginTop: "10px",
              marginLeft: "10%",
              padding: "7px",
              fontSize: "20px",
              borderRadius: "5px",
              border: "1px solid #000000",
              backgroundColor: "#0c0c0c",
              color: "white",
            }}
            id="category"
            type="text"
            placeholder="Category...."
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </label>
      </div>

      <div>
        <button
          style={{
            width: "82%",
            margin: "8px 10% 0 10%",
            borderRadius: "50px",
            padding: "5px",
            fontSize: "20px",
            border: "1px solid #000000",
            backgroundColor: updateId !== null ? "#006644" : "#1b0096",
            color: "white",
            cursor: "pointer",
          }}
          onClick={updateId !== null ? handleUpdate : handleCreate}
        >
          {updateId !== null ? "Update" : "Create"}
        </button>

        {updateId !== null && (
          <button
            style={{
              width: "82%",
              margin: "8px 10% 0 10%",
              borderRadius: "50px",
              padding: "5px",
              fontSize: "18px",
              border: "1px solid #555",
              backgroundColor: "#333",
              color: "white",
              cursor: "pointer",
            }}
            onClick={clearForm}
          >
            Cancel
          </button>
        )}

        <label>
          <input
            style={{
              width: "80%",
              marginTop: "10px",
              marginLeft: "10%",
              padding: "7px",
              fontSize: "20px",
              borderRadius: "5px",
              border: "1px solid #000000",
              backgroundColor: "#0c0c0c",
              color: "white",
            }}
            id="search"
            type="text"
            placeholder="Search...."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <div style={{ display: "flex" }}>
        <button
          style={{
            width: "35%",
            margin: "8px 10% 0 10%",
            borderRadius: "50px",
            padding: "5px",
            fontSize: "20px",
            border: "1px solid #000000",
            backgroundColor: searchMode === "title" ? "#5500ff" : "#1b0096",
            color: "white",
            cursor: "pointer",
          }}
          onClick={() => setSearchMode(searchMode === "title" ? null : "title")}
        >
          Search by title
        </button>
        <button
          style={{
            width: "35%",
            margin: "8px 10% 0 10%",
            borderRadius: "50px",
            padding: "5px",
            fontSize: "20px",
            border: "1px solid #000000",
            backgroundColor: searchMode === "category" ? "#5500ff" : "#1b0096",
            color: "white",
            cursor: "pointer",
          }}
          onClick={() =>
            setSearchMode(searchMode === "category" ? null : "category")
          }
        >
          Search by Category
        </button>
      </div>

      <div>
        <button
          style={{
            width: "82%",
            margin: "8px 10% 0 10%",
            borderRadius: "50px",
            padding: "5px",
            fontSize: "20px",
            border: "1px solid #000000",
            backgroundColor: "#1b0096",
            color: "white",
            cursor: "pointer",
          }}
          onClick={handleDeleteAll}
        >
          Delete All ({filtered.length})
        </button>
      </div>

      <table
        style={{
          width: "80%",
          margin: "20px 10% 40px 10%",
          border: "1px solid #000000",
          borderRadius: "5px",
          color: "white",
          textAlign: "center",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              id
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              title
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              price
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              taxes
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              ads
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              discount
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              total
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              category
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              update
            </th>
            <th style={{ padding: "8px", borderBottom: "1px solid #333" }}>
              delete
            </th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td
                colSpan={10}
                style={{ padding: "20px", color: "#555", fontSize: "16px" }}
              >
                No products found
              </td>
            </tr>
          ) : (
            filtered.map((p, i) => (
              <tr key={p.id} style={{ borderBottom: "1px solid #222" }}>
                <td style={{ padding: "8px" }}>{i + 1}</td>
                <td style={{ padding: "8px" }}>{p.title}</td>
                <td style={{ padding: "8px" }}>{p.price}</td>
                <td style={{ padding: "8px" }}>{p.taxes}</td>
                <td style={{ padding: "8px" }}>{p.ads}</td>
                <td style={{ padding: "8px" }}>{p.discount}</td>
                <td style={{ padding: "8px", color: "#4ade80" }}>{p.total}</td>
                <td style={{ padding: "8px" }}>{p.category}</td>
                <td style={{ padding: "8px" }}>
                  <button
                    style={{
                      borderRadius: "50px",
                      padding: "5px 12px",
                      fontSize: "16px",
                      border: "1px solid #000000",
                      backgroundColor: "#1b0096",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => loadForUpdate(p)}
                  >
                    Update
                  </button>
                </td>
                <td style={{ padding: "8px" }}>
                  <button
                    style={{
                      borderRadius: "50px",
                      padding: "5px 12px",
                      fontSize: "16px",
                      border: "1px solid #000000",
                      backgroundColor: "#cc0000",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}
