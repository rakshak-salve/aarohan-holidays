from twilio.rest import Client
from dotenv import load_dotenv
import os
load_dotenv()
# Your Account SID and Auth Token from console.twilio.com
account_sid = os.getenv('TwilioSID')
auth_token  = os.getenv('TwilioAUTH')

client = Client(account_sid, auth_token)


def Send_message(ClinetMessage,PhoneNumber):
    message = client.messages.create(
        to=PhoneNumber,
        from_=os.getenv("TwilioPhoneNumber"),
        body=ClinetMessage)

    print(message.sid)
    return message.sid

def SendWhatsappMessage(ClinetMessage,PhoneNumber):
    try:
        message = client.messages.create(
            from_='whatsapp:+14155238886',
            body=ClinetMessage,
            to=f'whatsapp:+91{PhoneNumber}'
            )
        return True
    except Exception as e:
        print(f"Error sending message: {e}")
        return False
    
 