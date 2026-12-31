import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

export default function Admin() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders/all");
      console.log("API DATA:", res.data); // 🔍 debug
      setOrders(res.data.data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Admin Dashboard</h2>

      {/* LOADING */}
      {loading && <p>Loading orders...</p>}

      {/* NO ORDERS */}
      {!loading && orders.length === 0 && (
        <p style={{ marginTop: "20px", color: "#777" }}>
          No orders found
        </p>
      )}

      {/* ORDERS GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>

        {orders.map((order, index) => (

          <div key={index} style={{
            border: "1px solid #ddd",
            padding: "15px",
            borderRadius: "12px",
            background: "#fff",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
            transition: "0.2s"
          }}>

            {/* IMAGE */}
            {order.image ? (
              <img
                src={`http://localhost:5000/${order.image}`}
                alt="Order"
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />
            ) : (
              <div style={{
                height: "200px",
                background: "#eee",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                No Image
              </div>
            )}

            {/* DETAILS */}
            <h3 style={{ marginTop: "12px" }}>{order.name}</h3>

            <p><b>Phone:</b> {order.phone}</p>
            <p><b>Sketch:</b> {order.sketchType}</p>
            <p><b>Size:</b> {order.size}</p>
            <p><b>Price:</b> ₹{order.price}</p>

            {/* STATUS (NEW 🔥) */}
            <p>
              <b>Status:</b>{" "}
              <span style={{
                color: order.status === "completed" ? "green" : "orange"
              }}>
                {order.status || "pending"}
              </span>
            </p>

            {/* DOWNLOAD BUTTON */}
            {order.image && (
              <a
                href={`http://localhost:5000/${order.image}`}
                download
                style={{
                  display: "inline-block",
                  marginTop: "10px",
                  padding: "8px 12px",
                  background: "#000",
                  color: "#fff",
                  borderRadius: "6px"
                }}
              >
                Download Image
              </a>
            )}

          </div>

        ))}

      </div>
    </div>
  );
}