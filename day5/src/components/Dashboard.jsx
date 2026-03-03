import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  CardActions,
  Button
} from '@mui/material'
import axios from 'axios'
import { useEffect, useState } from 'react'

const Dashboard = () => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then((res) => {
        const apiProducts = res.data
        const localProducts =
          JSON.parse(localStorage.getItem("newProducts")) || []

        setProducts([...localProducts, ...apiProducts])
      })
      .catch((err) => console.error(err))
  }, [])

  return (
    <div style={{ padding: '30px' }}>
      <Grid container spacing={3}>
        {products.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                height: 450,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={item.image}
                alt={item.name || item.title}
                sx={{ objectFit: 'contain', padding: '10px' }}
              />

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {item.name || item.title}
                </Typography>

                <Typography variant="body2">
                  Category: {item.model || item.category}
                </Typography>

                <Typography variant="body2">
                  Price: ${item.price}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    marginTop: 1,
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical'
                  }}
                >
                  {item.description}
                </Typography>
              </CardContent>

              <CardActions>
                <Button size="small" variant="contained">
                  View
                </Button>
                <Button size="small" variant="outlined">
                  Learn More
                </Button>
              </CardActions>

            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  )
}

export default Dashboard