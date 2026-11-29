import { useTranslation } from 'react-i18next'
import { Spin } from 'antd'
import React from 'react'
import styled from 'styled-components'
import { Logo } from '../ui/logo'

const Shell = styled.div`
  --omf-colors-text-primary: #29272f;
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  background: #fcfafc;
  color: #29272f;
  font-family: Inter, sans-serif;
  .auth-story {
    margin: 20px;
    padding: clamp(28px, 5vw, 72px);
    background: #f3e8f5;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 50px;
  }
  .auth-story h2 {
    font-size: clamp(38px, 4.5vw, 62px);
    font-weight: 500;
    letter-spacing: -2px;
    line-height: 1.12;
    color: #29272f;
    margin: 0 0 24px;
  }
  .auth-story em {
    font-family: Georgia, serif;
    font-weight: 400;
  }
  .auth-story p {
    max-width: 360px;
    font-size: 15px;
    line-height: 1.8;
    color: #77727c;
  }
  .auth-note {
    font-size: 11px;
    letter-spacing: 0.6px;
    color: #77727c;
  }
  .auth-art {
    background: #ffffff;
    border: 1px solid #e5dce9;
    border-radius: 14px;
    padding: 28px;
    margin: 42px 0;
    max-width: 350px;
    transform: rotate(-4deg);
    box-shadow: 0 20px 35px -25px #29272f50;
  }
  .auth-art > span {
    font-size: 10px;
    color: #83728c;
  }
  .auth-art h3 {
    font-size: 22px;
    color: #29272f;
    margin: 16px 0 22px;
    font-weight: 500;
  }
  .auth-art div {
    display: flex;
    gap: 10px;
  }
  .auth-art i {
    flex: 1;
    text-align: center;
    padding: 12px 0;
    border: 1px solid #e5dce9;
    border-radius: 6px;
    font-size: 18px;
    font-style: normal;
  }
  .auth-art i:last-child {
    background: #f3e8f5;
    border-color: #b18ac2;
  }
  .auth-main {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
    padding: 80px 20px 24px;
  }
  .auth-back {
    position: absolute;
    top: 32px;
    right: 36px;
    color: #77727c;
    font-size: 12px;
  }
  .auth-main > footer {
    margin-top: 30px;
    justify-content: center;
    font-size: 11px;
  }
  .auth-main > footer a,
  .auth-main > footer button,
  .auth-main > footer span,
  .auth-main > footer .ant-select {
    color: #77727c !important;
  }
  .auth-main > footer > div {
    flex: initial !important;
  }
  .ant-input,
  .ant-input-affix-wrapper {
    background: #ffffff !important;
    color: #29272f !important;
    border-color: #e5dce9 !important;
    min-height: 46px;
  }
  .ant-input-affix-wrapper > input.ant-input {
    min-height: 0;
  }
  .ant-form-item-label > label {
    color: #514359 !important;
    font-size: 12px !important;
  }
  .ant-btn-primary {
    background: #29272f !important;
    color: white !important;
    height: 46px;
    border-color: #29272f !important;
    box-shadow: none !important;
  }
  .ant-btn-link {
    color: #29272f !important;
  }
  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    .auth-story {
      display: none;
    }
    .auth-main {
      min-height: 100vh;
      padding: 75px 8px 24px;
    }
  }
`
export const AuthLayout: React.FC<{ loading?: boolean }> = ({ loading = false, children }) => {
  const { t } = useTranslation()
  return (
    <Spin spinning={loading}>
      <Shell className="auth-page">
        <aside className="auth-story">
          <Logo />
          <div>
            <h2>
              {t('workspace:authTitle')}
              <br />
              {t('workspace:authInfinite')} <em>{t('workspace:authPossibilities')}</em>
            </h2>
            <p>{t('workspace:authDescription')}</p>
            <div className="auth-art" aria-hidden="true">
              <span>{t('workspace:authFeedback')}</span>
              <h3>{t('workspace:authQuestion')}</h3>
              <div>
                <i>1</i>
                <i>2</i>
                <i>3</i>
                <i>4</i>
                <i>5 ✦</i>
              </div>
            </div>
          </div>
          <span className="auth-note">{t('workspace:authNote')}</span>
        </aside>
        <main className="auth-main">
          <a className="auth-back" href="/">
            {t('workspace:authBack')}
          </a>
          {children}
        </main>
      </Shell>
    </Spin>
  )
}
