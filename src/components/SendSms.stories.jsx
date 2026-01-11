import React from 'react';
import SendSms from './SendSms';

export default {
  title: 'Components/SendSms',
  component: SendSms,
};

export const Default = () => <SendSms />;

export const UnicodeMessage = () => <SendSms initialMessage={'こんにちは、こちらはテストメッセージです。'} />;

export const WithRecipients = () => <SendSms initialMessage={'Hello!'} initialNumbers={'+1234567890, +19876543210'} />;
