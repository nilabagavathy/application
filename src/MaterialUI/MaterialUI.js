import { AppBar,Toolbar , Typography } from '@mui/material'
import React from 'react'
import '../MaterialUI/Material.css'

const MaterialUI = () => {
  return (
    <div>
      <AppBar className='h1'>
        <Toolbar>
          <Typography variant="h1">SignIn</Typography>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default MaterialUI