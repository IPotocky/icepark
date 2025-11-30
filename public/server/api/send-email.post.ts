import nodemailer from 'nodemailer';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  // Получаем конфиг
  const config = useRuntimeConfig();
  
  // Валидация обязательных полей
  if (!body.name || !body.phone) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Имя и телефон обязательны для заполнения'
    });
  }

  // Проверяем наличие переменных окружения
  if (!config.yandexEmail || !config.yandexPassword || !config.targetEmail) {
    console.error('Missing environment variables:', {
      yandexEmail: !!config.yandexEmail,
      yandexPassword: !!config.yandexPassword,
      targetEmail: !!config.targetEmail
    });
    throw createError({
      statusCode: 500,
      message: 'Ошибка сервера: не настроены почтовые переменные'
    });
  }

  try {
    // Настройка транспортера для Яндекс Почты
    const transporter = nodemailer.createTransport({
      host: 'smtp.yandex.ru',
      port: 465,
      secure: true,
      auth: {
        user: config.yandexEmail,
        pass: config.yandexPassword
      }
    });

    // Проверяем подключение
    await transporter.verify();
    console.log('SMTP connection verified');

    // Формируем email сообщение
    const mailOptions = {
      from: config.yandexEmail,
      to: config.targetEmail,
      subject: `📧 Новая заявка с сайта ICEPARK от ${body.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <div style="background: linear-gradient(135deg, #268AF5 0%, #1e40af 100%); padding: 20px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; text-align: center;">Новая заявка с сайта ICEPARK</h1>
          </div>
          
          <div style="padding: 25px; background: #f8fafc; border: 1px solid #e2e8f0;">
            <h2 style="color: #268AF5; margin-top: 0;">Информация о клиенте:</h2>
            
            <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden;">
              <tr style="background: #f1f5f9;">
                <td style="padding: 12px 16px; font-weight: bold; border-bottom: 1px solid #e2e8f0; width: 120px;">Имя:</td>
                <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">${body.name}</td>
              </tr>
              <tr style="background: #f8fafc;">
                <td style="padding: 12px 16px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Телефон:</td>
                <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">
                  <a href="tel:${body.phone}" style="color: #268AF5; text-decoration: none; font-weight: bold;">
                    ${body.phone}
                  </a>
                </td>
              </tr>
              ${body.email ? `
              <tr style="background: white;">
                <td style="padding: 12px 16px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Email:</td>
                <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">
                  <a href="mailto:${body.email}" style="color: #268AF5; text-decoration: none;">
                    ${body.email}
                  </a>
                </td>
              </tr>
              ` : ''}
              ${body.message ? `
              <tr style="background: #f8fafc;">
                <td style="padding: 12px 16px; font-weight: bold; border-bottom: 1px solid #e2e8f0; vertical-align: top;">Сообщение:</td>
                <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">${body.message}</td>
              </tr>
              ` : ''}
              <tr style="background: white;">
                <td style="padding: 12px 16px; font-weight: bold;">Дата:</td>
                <td style="padding: 12px 16px;">${body.date || new Date().toLocaleString('ru-RU')}</td>
              </tr>
              ${body.source ? `
              <tr style="background: #f8fafc;">
                <td style="padding: 12px 16px; font-weight: bold;">Источник:</td>
                <td style="padding: 12px 16px;">${body.source}</td>
              </tr>
              ` : ''}
            </table>
          </div>
          
          <div style="background: #f1f5f9; padding: 15px; text-align: center; border-radius: 0 0 10px 10px; border: 1px solid #e2e8f0; border-top: none;">
            <p style="margin: 0; color: #64748b; font-size: 12px;">
              Это сообщение было отправлено автоматически с формы обратной связи сайта 
              <a href="https://icepark37.ru" style="color: #268AF5; text-decoration: none;">ICEPARK</a>
            </p>
          </div>
        </div>
      `
    };

    // Отправляем email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);

    return { 
      success: true, 
      message: 'Сообщение успешно отправлено',
      messageId: info.messageId
    };

  } catch (error: any) {
    console.error('Email sending error:', error);
    
    // Более детальная обработка ошибок
    let errorMessage = 'Ошибка при отправке сообщения';
    
    if (error.code === 'EAUTH') {
      errorMessage = 'Ошибка авторизации почты. Проверьте логин и пароль.';
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Ошибка подключения к почтовому серверу.';
    }
    
    throw createError({
      statusCode: 500,
      message: errorMessage
    });
  }
});