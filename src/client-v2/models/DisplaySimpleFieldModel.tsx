import React from 'react';
import { ClickableFieldModel } from '@nocobase/client-v2';
import { DisplayItemModel } from '@nocobase/flow-engine';
import { tExpr } from '../locale';

export class DisplaySimpleFieldModel extends ClickableFieldModel {

  public renderComponent(value: string | number) {
    const React = this.context.React;
    
    // model?.props から overflowMode と step を取得
    const { prefix, suffix, overflowMode, step } = this.context.model?.props || {};

    const rawValue = value !== undefined && value !== null ? value : this.context.value;
    const numValue = rawValue !== undefined && rawValue !== null && rawValue !== '' ? Number(rawValue) : NaN;
    
    let formattedText = '';

    if (!isNaN(numValue)) {
      // step（例: "0.01" や "0.1"）から小数点以下の桁数を自動計算
      let fractionDigits = 0;
      if (step) {
        const stepStr = String(step);
        if (stepStr.includes('.')) {
          fractionDigits = stepStr.split('.')[1].length;
        }
      }

      // 計算された桁数（fractionDigits）をフォーマットに適用
      formattedText = numValue.toLocaleString(undefined, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits
      });
    }

    const whiteSpace = overflowMode === 'wrap' ? 'pre-line' : 'nowrap';
  
    const fieldStyle = {
      display: 'block',
      width: '100%',
      whiteSpace: whiteSpace,
      textAlign: 'right',
      paddingRight: '8px',
    } as const;

    if (formattedText === '') {
      return null;
    }

    return (
      <span style={fieldStyle}>
        {prefix}
        {formattedText}
        {suffix}
      </span>
    );
  }
}

DisplaySimpleFieldModel.define({
  label: tExpr('Simple field (Right-aligned)'),
});

// 各種数値系インターフェースにバインド
DisplayItemModel.bindModelToInterface('DisplaySimpleFieldModel', [
  'input',
  'number',
  'integer',
  'float',
  'percent',
  'currency'
]);
