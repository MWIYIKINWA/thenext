

import { FloatingWhatsApp } from 'react-floating-whatsapp'


const WhatsAppChat = () => {

  
  const message = 'Hello! Ready to elevate your brand?';

 

  return (
    <>
     
      <FloatingWhatsApp 
         
         phoneNumber = "+256783694161"
         accountName='Contivibe Media'
         avatar = 'assets/images/logo-white.jpg'
         statusMessage='Typically Replies within 1 minute'
         chatMessage={message}
         placeholder='Type your message'
         allowClickAway
         notification
         notificationSound
         darkMode={false}
         

       />
      
    </>
  );
};

export default WhatsAppChat;
