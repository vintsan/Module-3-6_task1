const express = require('express')
const chalk = require('chalk')
const path = require('path')
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser')
const { addRequest, getRequests } = require('./requests.controller')
const { loginUser } = require('./users.controller')
const auth = require('./middlewares/auth')

const port = 3000
const app = express()

app.set('view engine', 'ejs')
app.set('views', 'pages')

app.use(express.static(path.resolve(__dirname, 'public')))
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({
  extended: true
}))

app.get('/login', async (req, res) => {
  res.render('login', {
    title: 'Express App',
    error: undefined
  })
})

app.post('/login', async (req, res) => {
  try {
    const token = await loginUser(req.body.email, req.body.password);

    res.cookie('token', token, { httpOnly: true });

    res.redirect('/requests')
  } catch (e) {
    res.render('login', {
      title: 'Express App',
      error: e.message
    })
  }
})

app.get('/logout', (req, res) => {
  res.cookie('token', '', { httpOnly: true })

  res.redirect('/login')
})

app.get('/', async (req, res) => {
  res.render('index', {
    title: 'Express App',
    success: false,
    error: false
  })
})

app.post('/', async (req, res) => {
  try {
    const { fullName, phone, problem } = req.body

    if (!fullName || !fullName.trim()) {
      return res.render('index', {
        title: 'Express App',
        success: false,
        error: 'Поле "ФИО" обязательно для заполнения'
      })
    }

    if (!phone || !phone.trim()) {
      return res.render('index', {
        title: 'Express App',
        success: false,
        error: 'Поле "Номер телефона" обязательно для заполнения'
      })
    }

    await addRequest(fullName.trim(), phone.trim(), problem ? problem.trim() : '')

    res.render('index', {
      title: 'Express App',
      success: true,
      error: false
    })
  } catch (e) {
    console.error('Creation error', e)
    res.render('index', {
      title: 'Express App',
      success: false,
      error: 'Произошла ошибка. Пожалуйста, попробуйте снова.'
    })
  }
})

app.use(auth);

app.get('/requests', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const sort = req.query.sort || 'createdAt'
    const order = req.query.order || 'desc'
    const search = req.query.search || ''

    const result = await getRequests({ page, limit, sort, order, search })

    res.render('requests', {
      title: 'Express App',
      requests: result.requests,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
      sort,
      order,
      search
    })
  } catch (e) {
    res.render('requests', {
      title: 'Express App',
      requests: [],
      total: 0,
      page: 1,
      totalPages: 0,
      sort: 'createdAt',
      order: 'desc',
      search: ''
    })
  }
})

// Registration routes — commented out as per requirements
// const { addUser } = require('./users.controller')
//
// app.get('/register', async (req, res) => {
//   res.render('register', {
//     title: 'Express App',
//     error: undefined
//   })
// })
//
// app.post('/register', async (req, res) => {
//   try {
//     await addUser(req.body.email, req.body.password);
//
//     res.redirect('/login')
//   } catch (e) {
//     if (e.code === 11000) {
//       res.render('register', {
//         title: 'Express App',
//         error: 'Email is already registered'
//       })
//
//       return
//     }
//     res.render('register', {
//       title: 'Express App',
//       error: e.message
//     })
//   }
// })

mongoose.connect(
  'mongodb+srv://user:pass@cluster0.xxxxxxxx.mongodb.net/notesmed?appName=Cluster0'
).then(() => {
  app.listen(port, () => {
    console.log(chalk.green(`Server has been started on port ${port}...`))
  })
})
