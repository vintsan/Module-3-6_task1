function setPhoneMask(input) {
  input.addEventListener('input', function () {
    let value = this.value.replace(/\D/g, '')
    if (value.length > 11) value = value.slice(0, 11)

    let formatted = ''
    if (value.length > 0) {
      formatted = '+' + value[0]
    }
    if (value.length > 1) {
      formatted += ' (' + value.slice(1, 4)
    }
    if (value.length > 4) {
      formatted += ') ' + value.slice(4, 7)
    }
    if (value.length > 7) {
      formatted += '-' + value.slice(7, 9)
    }
    if (value.length > 9) {
      formatted += '-' + value.slice(9, 11)
    }

    this.value = formatted
  })
}

document.addEventListener('DOMContentLoaded', function () {
  var phoneInput = document.getElementById('phone')
  if (phoneInput) {
    setPhoneMask(phoneInput)
  }

  var form = document.getElementById('request-form')
  var submitBtn = document.getElementById('submit-btn')

  if (form && submitBtn) {
    form.addEventListener('submit', function () {
      submitBtn.disabled = true
      submitBtn.textContent = 'Отправка...'
    })
  }
})
