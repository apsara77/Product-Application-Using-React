import { AppBar, Toolbar, Typography, Button } from '@mui/material'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        background:
          'linear-gradient(252deg, rgba(234,232,155,1) 0%, rgba(144,74,79,1) 100%)'
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          PRODUCT APPLICATION
        </Typography>

        <Button
          component={Link}
          to="/"
          variant="contained"
          color="success"
        >
          Product
        </Button>

        &nbsp;&nbsp;

        <Button
  component={Link}
  to="/add"
  variant="contained"
  color="success"
>
  Add Product
</Button>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar