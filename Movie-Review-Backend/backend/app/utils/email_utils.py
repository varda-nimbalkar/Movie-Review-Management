"""
Email Utility
--------------
Handles sending emails via Gmail SMTP for password reset functionality.
"""

import smtplib
from email.mime.text import MIMEText
from app.config.settings import settings


async def send_password_reset_email(email: str, reset_token: str) -> bool:
    """
    Send password reset email to user
    
    Args:
        email: User's email address
        reset_token: JWT token for password reset
        
    Returns:
        True if email sent successfully, False otherwise
    """
    try:
        # Create reset link
        reset_link = f"{settings.FRONTEND_URL}/reset-password?token={reset_token}"
        
        # Email content
        subject = "Password Reset Request - Movie Review API"
        
        # Plain text email body
        body = f"""Password reset link:

{reset_link}
"""
        
        # Create message
        message = MIMEText(body, "plain")
        message["Subject"] = subject
        message["From"] = f"{settings.EMAILS_FROM_NAME} <{settings.EMAILS_FROM_EMAIL}>"
        message["To"] = email
        
        # Send email via Gmail SMTP
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
            server.starttls()  # Secure the connection
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.send_message(message)
        
        print(f"✅ Password reset email sent to: {email}")
        return True
        
    except Exception as e:
        print(f"❌ Failed to send email to {email}: {str(e)}")
        return False
