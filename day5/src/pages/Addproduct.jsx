import { Button, TextField, MenuItem } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AddProduct = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    model: '',
    description: '',
    image: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Get existing local products
    const existingProducts =
      JSON.parse(localStorage.getItem("newProducts")) || []

    // Add new product
    const updatedProducts = [...existingProducts, formData]

    // Save back
    localStorage.setItem("newProducts", JSON.stringify(updatedProducts))

    alert("Product Added Successfully")

    // Redirect to Dashboard
    navigate("/")
  }

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: 'auto' }}>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        <TextField
          fullWidth
          label="Product Name"
          name="name"
          margin="normal"
          value={formData.name}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Price"
          name="price"
          type="number"
          margin="normal"
          value={formData.price}
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          label="Model"
          name="model"
          margin="normal"
          value={formData.model}
          onChange={handleChange}
        >
          <MenuItem value="Dress">Dress</MenuItem>
          <MenuItem value="Electronics">Electronics</MenuItem>
          <MenuItem value="Shoes">Shoes</MenuItem>
          <MenuItem value="Accessories">Accessories</MenuItem>
          <MenuItem value="Others">Others</MenuItem>
        </TextField>

        <TextField
          fullWidth
          label="Description"
          name="description"
          multiline
          rows={3}
          margin="normal"
          value={formData.description}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Image URL"
          name="image"
          margin="normal"
          value={formData.image}
          onChange={handleChange}
        />

        {formData.image && (
          <div style={{ marginTop: '15px', textAlign: 'center' }}>
            <img
              src={formData.image}
              alt="Preview"
              style={{ maxWidth: '200px' }}
            />
          </div>
        )}

        <br />

        <Button
          fullWidth
          type="submit"
          variant="contained"
          color="primary"
        >
          Add Product
        </Button>

      </form>
    </div>
  )
}

export default AddProduct