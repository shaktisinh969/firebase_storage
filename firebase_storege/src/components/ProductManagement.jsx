import { useEffect, useState } from "react";

import { db, storage } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

function ProductManagement() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const [editingId, setEditingId] = useState(null);

  const productsRef = collection(db, "products");

  const fetchProducts = async () => {
    const data = await getDocs(productsRef);

    setProducts(
      data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }))
    );
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description) {
      alert("Fill all fields");
      return;
    }

    let imageUrl = "";

    if (imageFile) {
      const imageRef = ref(
        storage,
        `products/${Date.now()}-${imageFile.name}`
      );

      await uploadBytes(imageRef, imageFile);

      imageUrl = await getDownloadURL(imageRef);
    }

    if (editingId) {
      await updateDoc(
        doc(db, "products", editingId),
        {
          name,
          description,
          ...(imageUrl && { imageUrl }),
        }
      );

      setEditingId(null);
    } else {
      await addDoc(productsRef, {
        name,
        description,
        imageUrl,
      });
    }

    setName("");
    setDescription("");
    setImageFile(null);

    fetchProducts();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "products", id));

    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setName(product.name);
    setDescription(product.description);
  };

  return (
    <div className="container">
      <h1>Product Manager</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <input
          type="file"
          onChange={(e) =>
            setImageFile(e.target.files[0])
          }
        />

        <button type="submit">
          {editingId
            ? "Update Product"
            : "Add Product"}
        </button>
      </form>

      <div className="product-grid">
        {products.map((product) => (
          <div
            className="product-card"
            key={product.id}
          >
            {product.imageUrl && (
              <img
                src={product.imageUrl}
                alt={product.name}
              />
            )}

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <div className="actions">
              <button
                className="edit-btn"
                onClick={() =>
                  handleEdit(product)
                }
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(product.id)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductManagement;