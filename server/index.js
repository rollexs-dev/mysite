import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'
import connectDB from './config/database.js'
import Contact from './models/Contact.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// MongoDB Bağlantısı
connectDB()

// Middleware
app.use(cors())
app.use(express.json())

// Email transporter configuration
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'outlook',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
}

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Lütfen tüm alanları doldurun.',
      })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Geçerli bir e-posta adresi girin.',
      })
    }

    // MongoDB'ye kaydet
    const contact = new Contact({
      name,
      email,
      subject,
      message,
    })

    await contact.save()

    // Email gönder
    try {
      const transporter = createTransporter()

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'guray.ozseker@outlook.com',
        subject: `Portfolio İletişim Formu: ${subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1f2937; border-bottom: 2px solid #1f2937; padding-bottom: 10px;">
              Yeni İletişim Formu Mesajı
            </h2>
            <div style="margin-top: 20px; line-height: 1.6;">
              <p><strong>Gönderen:</strong> ${name}</p>
              <p><strong>E-posta:</strong> ${email}</p>
              <p><strong>Konu:</strong> ${subject}</p>
              <div style="margin-top: 20px; padding: 15px; background-color: #f3f4f6; border-radius: 5px;">
                <p><strong>Mesaj:</strong></p>
                <p style="white-space: pre-wrap;">${message}</p>
              </div>
            </div>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px;">
              <p>Bu mesaj portfolio web sitenizdeki iletişim formundan gönderilmiştir.</p>
              <p>Mesaj ID: ${contact._id}</p>
            </div>
          </div>
        `,
        replyTo: email,
      }

      await transporter.sendMail(mailOptions)
    } catch (emailError) {
      console.error('Email gönderme hatası (mesaj veritabanına kaydedildi):', emailError)
      // Email gönderilemese bile veritabanına kaydedildi, kullanıcıya başarı mesajı göster
    }

    res.status(200).json({
      success: true,
      message: 'Mesajınız başarıyla gönderildi!',
    })
  } catch (error) {
    console.error('İletişim formu hatası:', error)
    res.status(500).json({
      success: false,
      message: 'Mesaj gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.',
    })
  }
})

// Mesajları listeleme endpoint'i (opsiyonel - admin paneli için)
app.get('/api/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    res.status(200).json({
      success: true,
      data: contacts,
    })
  } catch (error) {
    console.error('Mesajları getirme hatası:', error)
    res.status(500).json({
      success: false,
      message: 'Mesajlar getirilirken bir hata oluştu.',
    })
  }
})

// Mesajı okundu olarak işaretle
app.patch('/api/contacts/:id/read', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    )

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Mesaj bulunamadı.',
      })
    }

    res.status(200).json({
      success: true,
      data: contact,
    })
  } catch (error) {
    console.error('Mesaj güncelleme hatası:', error)
    res.status(500).json({
      success: false,
      message: 'Mesaj güncellenirken bir hata oluştu.',
    })
  }
})

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    // MongoDB bağlantısını kontrol et
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    
    res.json({
      status: 'OK',
      message: 'Server is running',
      database: dbStatus,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      message: error.message,
    })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
})
