import React, { Children } from 'react'
import {Grid,TextField,Button} from '@mui/material'

const Layout = ({children}) => {
  return (
    <main className="h-screen border-red-500 border-">
      <Grid container>
        <Grid item xs={12} md={8} lg={5}>
          { children}
        </Grid>
        <Grid item className="h-screen w-full " xs={0} md={4} lg={7}>
          <img
  className="w-full h-screen object-cover"
  src="/images/commute-banner.png"
  alt="Commute Banner"
/>
        </Grid>
      </Grid>
    </main>
  )
}

export default Layout