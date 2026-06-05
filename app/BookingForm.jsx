"use client";

import { useState } from "react";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form className="form-panel" action="#" method="post" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="service">服务项目</label>
          <select id="service" name="service" required>
            <option value="">请选择服务</option>
            <option>基础香氛洗护</option>
            <option>猫咪舒缓洗护</option>
            <option>全身精修造型</option>
            <option>皮毛护理 / 开结</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="pet">宠物类型</label>
          <select id="pet" name="pet" required>
            <option value="">请选择宠物类型</option>
            <option>小型犬</option>
            <option>中大型犬</option>
            <option>猫咪</option>
            <option>其他小宠</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="time">洗护时间</label>
          <input id="time" name="time" type="datetime-local" required />
        </div>
        <div className="field">
          <label htmlFor="phone">联系人电话</label>
          <input id="phone" name="phone" type="tel" placeholder="请输入手机号" required />
        </div>
        <div className="field">
          <label htmlFor="name">联系人姓名</label>
          <input id="name" name="name" type="text" placeholder="请输入姓名" required />
        </div>
        <div className="field">
          <label htmlFor="size">宠物体重</label>
          <select id="size" name="size">
            <option value="">请选择体重范围</option>
            <option>5kg 以下</option>
            <option>5kg - 12kg</option>
            <option>12kg - 25kg</option>
            <option>25kg 以上</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="note">备注</label>
          <textarea
            id="note"
            name="note"
            placeholder="例如：是否打结、皮肤敏感、是否怕吹风、是否需要指定造型。"
          />
        </div>
      </div>
      <div className="form-actions">
        <button className="button" type="submit">
          提交预约
        </button>
        <span className="field-hint">提交后门店会尽快电话确认，最终档期以确认电话为准。</span>
      </div>
      <p className={`success-message${submitted ? " is-visible" : ""}`}>
        预约信息已提交，门店会尽快联系您确认档期。
      </p>
    </form>
  );
}
