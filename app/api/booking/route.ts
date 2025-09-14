import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, preferredDate, preferredTime, message } = await request.json()

    // Validate required fields
    if (!name || !email || !phone || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create transporter using environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    })

    // Format the date and time for better readability
    const formattedDate = new Date(preferredDate).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    const formattedTime = new Date(`2000-01-01T${preferredTime}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })

    // Email content
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #16a34a; margin: 0; font-size: 28px;">📅 New Meeting Request</h1>
            <p style="color: #666; margin: 10px 0 0 0;">CallMint.tech Booking System</p>
          </div>
          
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #16a34a; margin-bottom: 25px;">
            <h2 style="color: #16a34a; margin: 0 0 15px 0; font-size: 20px;">📋 Contact Information</h2>
            <p style="margin: 8px 0; color: #333;"><strong>👤 Name:</strong> ${name}</p>
            <p style="margin: 8px 0; color: #333;"><strong>📧 Email:</strong> <a href="mailto:${email}" style="color: #16a34a;">${email}</a></p>
            <p style="margin: 8px 0; color: #333;"><strong>📱 Phone:</strong> <a href="tel:${phone}" style="color: #16a34a;">${phone}</a></p>
          </div>
          
          <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6; margin-bottom: 25px;">
            <h2 style="color: #3b82f6; margin: 0 0 15px 0; font-size: 20px;">🗓️ Preferred Meeting Time</h2>
            <p style="margin: 8px 0; color: #333;"><strong>📅 Date:</strong> ${formattedDate}</p>
            <p style="margin: 8px 0; color: #333;"><strong>⏰ Time:</strong> ${formattedTime}</p>
          </div>
          
          ${message ? `
          <div style="background-color: #fefce8; padding: 20px; border-radius: 8px; border-left: 4px solid #eab308; margin-bottom: 25px;">
            <h2 style="color: #eab308; margin: 0 0 15px 0; font-size: 20px;">💬 Additional Information</h2>
            <p style="margin: 0; color: #333; line-height: 1.6;">${message}</p>
          </div>
          ` : ''}
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; text-align: center;">
            <h3 style="color: #374151; margin: 0 0 15px 0;">🚀 Next Steps</h3>
            <p style="color: #6b7280; margin: 0; line-height: 1.6;">
              Please respond to this email to confirm the meeting time or suggest an alternative.
              We'll send a calendar invite once confirmed.
            </p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p style="color: #9ca3af; font-size: 14px; margin: 0;">
              This booking request was submitted through CallMint.tech
            </p>
          </div>
        </div>
      </div>
    `

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.CONTACT_EMAIL, // Send to your contact email
      subject: `🚀 New Meeting Request from ${name} - ${formattedDate}`,
      html: emailContent,
      replyTo: email,
    })

    // Send confirmation email to the user
    const confirmationEmail = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #16a34a; margin: 0; font-size: 28px;">✅ Booking Request Received!</h1>
            <p style="color: #666; margin: 10px 0 0 0;">Thank you for your interest in CallMint.tech</p>
          </div>
          
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #16a34a; margin: 0 0 15px 0; font-size: 20px;">📋 Your Request Details</h2>
            <p style="margin: 8px 0; color: #333;"><strong>📅 Preferred Date:</strong> ${formattedDate}</p>
            <p style="margin: 8px 0; color: #333;"><strong>⏰ Preferred Time:</strong> ${formattedTime}</p>
          </div>
          
          <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #3b82f6; margin: 0 0 15px 0; font-size: 20px;">🚀 What Happens Next?</h2>
            <ul style="color: #333; line-height: 1.8; margin: 0; padding-left: 20px;">
              <li>Our team will review your request within 24 hours</li>
              <li>We'll confirm your meeting time or suggest alternatives</li>
              <li>You'll receive a calendar invite with meeting details</li>
              <li>We'll prepare a personalized demo based on your needs</li>
            </ul>
          </div>
          
          <div style="text-align: center; background-color: #f3f4f6; padding: 20px; border-radius: 8px;">
            <p style="color: #374151; margin: 0 0 15px 0; font-weight: bold;">Questions? Need to reschedule?</p>
            <p style="color: #6b7280; margin: 0;">Simply reply to this email or call us at <strong>+1 833 722 1177</strong></p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p style="color: #9ca3af; font-size: 14px; margin: 0;">
              CallMint.tech - Next-generation AI call automation<br>
              Built with n8n, VAPI & advanced workflows
            </p>
          </div>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: '✅ Meeting Request Confirmed - CallMint.tech',
      html: confirmationEmail,
    })

    return NextResponse.json(
      { message: 'Booking request sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending booking email:', error)
    return NextResponse.json(
      { error: 'Failed to send booking request' },
      { status: 500 }
    )
  }
}