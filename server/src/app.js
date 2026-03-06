const express = require('express')
const cors = require('cors')
const { sequelize } = require('./models')
const config = require('./config/config')

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.use('/assets', express.static('public'))

require('./userPassport')

// routes
require('./routes')(app)

// start server
const port = config.port || 8081

sequelize.sync().then(() => {

  app.listen(port, () => {
    console.log('Server running on port ' + port)
  })

}).catch(err=>{
  console.log(err)
})